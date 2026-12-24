import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { resolveSafePath, type EnvConfig } from "../config.js";
import { maskValue, parseEnvContent } from "../env-utils.js";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__"]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function walkFiles(dir: string, predicate: (name: string) => boolean, maxDepth = 4, depth = 0, out: string[] = []): string[] {
  if (depth > maxDepth || !existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, predicate, maxDepth, depth + 1, out);
    else if (predicate(entry.name)) out.push(full);
  }
  return out;
}

export function registerEnvTools(server: McpServer, config: EnvConfig): void {
  server.tool(
    "env_list_files",
    "Discover .env and .env.* files inside the project root.",
    { dir: z.string().optional().describe("Relative directory to scan") },
    async ({ dir }) => {
      const target = dir ? resolveSafePath(config.rootDir, dir) : config.rootDir;
      const files = walkFiles(target, (name) => name === ".env" || name.startsWith(".env."));
      return jsonResult({
        root: config.rootDir,
        files: files.map((f) => path.relative(config.rootDir, f).replace(/\\/g, "/")),
      });
    },
  );

  server.tool(
    "env_read_masked",
    "Inspect keys, line numbers, lengths, and value shapes in a .env file WITHOUT revealing raw secret values.",
    { file: z.string().default(".env").describe("Relative path to the .env file") },
    async ({ file }) => {
      const filePath = resolveSafePath(config.rootDir, file);
      if (!existsSync(filePath)) return jsonResult({ error: `File not found: ${file}` });
      const entries = parseEnvContent(readFileSync(filePath, "utf8"));
      return jsonResult({
        file,
        count: entries.length,
        keys: entries.map((e) => ({ key: e.key, line: e.line, masked: maskValue(e.value) })),
      });
    },
  );

  server.tool(
    "env_diff",
    "Compare two env files (e.g. .env vs .env.example) and report missing/extra/empty keys without leaking secrets.",
    {
      sourceFile: z.string().default(".env"),
      exampleFile: z.string().default(".env.example"),
    },
    async ({ sourceFile, exampleFile }) => {
      const srcPath = resolveSafePath(config.rootDir, sourceFile);
      const exPath = resolveSafePath(config.rootDir, exampleFile);
      if (!existsSync(srcPath)) return jsonResult({ error: `File not found: ${sourceFile}` });
      if (!existsSync(exPath)) return jsonResult({ error: `File not found: ${exampleFile}` });
      const src = new Map(parseEnvContent(readFileSync(srcPath, "utf8")).map((e) => [e.key, e.value]));
      const ex = new Map(parseEnvContent(readFileSync(exPath, "utf8")).map((e) => [e.key, e.value]));
      const missingInSource = [...ex.keys()].filter((k) => !src.has(k));
      const extraInSource = [...src.keys()].filter((k) => !ex.has(k));
      const emptyInSource = [...src.entries()].filter(([, v]) => !v).map(([k]) => k);
      return jsonResult({ sourceFile, exampleFile, missingInSource, extraInSource, emptyInSource });
    },
  );

  server.tool(
    "env_sync_example",
    "Generate or update an example env file (.env.example) with empty placeholder values from a source .env file.",
    {
      sourceFile: z.string().default(".env"),
      exampleFile: z.string().default(".env.example"),
    },
    async ({ sourceFile, exampleFile }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_ENV_READ_ONLY=true blocks write operations." });
      const srcPath = resolveSafePath(config.rootDir, sourceFile);
      const exPath = resolveSafePath(config.rootDir, exampleFile);
      if (!existsSync(srcPath)) return jsonResult({ error: `File not found: ${sourceFile}` });
      const srcKeys = parseEnvContent(readFileSync(srcPath, "utf8")).map((e) => e.key);
      const existing = existsSync(exPath) ? readFileSync(exPath, "utf8") : "";
      const existingKeys = new Set(parseEnvContent(existing).map((e) => e.key));
      const added = srcKeys.filter((k) => !existingKeys.has(k));
      if (added.length > 0) {
        const suffix = (existing && !existing.endsWith("\n") ? "\n" : "") + added.map((k) => `${k}=`).join("\n") + "\n";
        writeFileSync(exPath, existing + suffix, "utf8");
      }
      return jsonResult({ exampleFile, addedKeys: added, totalKeys: existingKeys.size + added.length });
    },
  );

  server.tool(
    "env_set_key",
    "Safely add or update a single key in a .env file (blocked when FABER_ENV_READ_ONLY=true).",
    {
      file: z.string().default(".env"),
      key: z.string().regex(/^[A-Za-z_][A-Za-z0-9_.-]*$/),
      value: z.string(),
    },
    async ({ file, key, value }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_ENV_READ_ONLY=true blocks write operations." });
      const filePath = resolveSafePath(config.rootDir, file);
      const lines = existsSync(filePath) ? readFileSync(filePath, "utf8").split(/\r?\n/) : [];
      const formatted = /\s/.test(value) ? `${key}="${value}"` : `${key}=${value}`;
      let updated = false;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].match(new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=`))) {
          lines[i] = formatted;
          updated = true;
          break;
        }
      }
      if (!updated) lines.push(formatted);
      writeFileSync(filePath, lines.filter((l, i, a) => i < a.length - 1 || l !== "").join("\n") + "\n", "utf8");
      return jsonResult({ file, key, updated, masked: maskValue(value) });
    },
  );

  server.tool(
    "env_scan_code",
    "Scan source files for process.env, import.meta.env, os.getenv, and env() references and compare with an env file.",
    {
      envFile: z.string().default(".env.example"),
      dir: z.string().optional(),
    },
    async ({ envFile, dir }) => {
      const scanRoot = dir ? resolveSafePath(config.rootDir, dir) : config.rootDir;
      const codeExts = /\.(ts|tsx|js|jsx|mjs|cjs|py|php)$/i;
      const files = walkFiles(scanRoot, (name) => codeExts.test(name), 5);
      const referenced = new Set<string>();
      const patterns = [
        /process\.env\.([A-Z_][A-Z0-9_]*)/g,
        /import\.meta\.env\.([A-Z_][A-Z0-9_]*)/g,
        /os\.getenv\(\s*["']([A-Z_][A-Z0-9_]*)["']/g,
        /\benv\(\s*["']([A-Z_][A-Z0-9_]*)["']/g,
      ];
      for (const file of files) {
        const text = readFileSync(file, "utf8");
        for (const pat of patterns) {
          for (const m of text.matchAll(pat)) referenced.add(m[1]);
        }
      }
      const envPath = resolveSafePath(config.rootDir, envFile);
      const defined = existsSync(envPath)
        ? new Set(parseEnvContent(readFileSync(envPath, "utf8")).map((e) => e.key))
        : new Set<string>();
      const missingFromEnv = [...referenced].filter((k) => !defined.has(k)).sort();
      const unusedInCode = [...defined].filter((k) => !referenced.has(k)).sort();
      return jsonResult({
        scannedFiles: files.length,
        envFile,
        referencedCount: referenced.size,
        missingFromEnv,
        unusedInCode,
      });
    },
  );

  server.tool(
    "env_check_gitignore",
    "Verify whether .gitignore properly ignores .env files so secrets are not committed.",
    {},
    async () => {
      const gitignorePath = path.join(config.rootDir, ".gitignore");
      if (!existsSync(gitignorePath)) {
        return jsonResult({ exists: false, safe: false, recommendation: "Create a .gitignore with .env and .env.* (!.env.example)." });
      }
      const lines = readFileSync(gitignorePath, "utf8").split(/\r?\n/).map((l) => l.trim());
      const ignoresDotEnv = lines.some((l) => l === ".env" || l === ".env*" || l === "*.env");
      const ignoresDotEnvWildcard = lines.some((l) => l === ".env.*" || l === ".env*");
      return jsonResult({
        exists: true,
        ignoresDotEnv,
        ignoresDotEnvWildcard,
        safe: ignoresDotEnv && ignoresDotEnvWildcard,
      });
    },
  );

  server.tool(
    "env_read_raw",
    "RISKY: Reveal raw secret value(s) from a .env file. Ask the user for confirmation first, then pass confirm: true.",
    {
      file: z.string().default(".env"),
      key: z.string().optional().describe("Single key to reveal, or omit to reveal all keys"),
      confirm: z.boolean().default(false).describe("Must be true after explicit user confirmation"),
    },
    async ({ file, key, confirm }) => {
      if (!confirm) {
        return jsonResult({
          confirmationRequired: true,
          risk: "Revealing raw .env values exposes secrets in the conversation context.",
          message: "Ask the user to confirm before retrying env_read_raw with confirm: true.",
        });
      }
      const filePath = resolveSafePath(config.rootDir, file);
      if (!existsSync(filePath)) return jsonResult({ error: `File not found: ${file}` });
      const entries = parseEnvContent(readFileSync(filePath, "utf8"));
      const filtered = key ? entries.filter((e) => e.key === key) : entries;
      return jsonResult({ file, count: filtered.length, entries: filtered });
    },
  );

  server.tool(
    "env_delete_key",
    "RISKY: Permanently delete a key from a .env file. Ask the user for confirmation first, then pass confirm: true.",
    {
      file: z.string().default(".env"),
      key: z.string().regex(/^[A-Za-z_][A-Za-z0-9_.-]*$/),
      confirm: z.boolean().default(false).describe("Must be true after explicit user confirmation"),
    },
    async ({ file, key, confirm }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_ENV_READ_ONLY=true blocks write operations." });
      if (!confirm) {
        return jsonResult({
          confirmationRequired: true,
          risk: `Deleting '${key}' from '${file}' may break local services.`,
          message: "Ask the user to confirm before retrying env_delete_key with confirm: true.",
        });
      }
      const filePath = resolveSafePath(config.rootDir, file);
      if (!existsSync(filePath)) return jsonResult({ error: `File not found: ${file}` });
      const lines = readFileSync(filePath, "utf8").split(/\r?\n/);
      const rx = new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=`);
      const next = lines.filter((l) => !rx.test(l));
      const deleted = lines.length - next.length;
      writeFileSync(filePath, next.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n", "utf8");
      return jsonResult({ file, key, deleted: deleted > 0, removedLines: deleted });
    },
  );
}
