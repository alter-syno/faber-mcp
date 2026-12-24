#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-migrate/icons/logo.svg";

export function detectDbKeys(envText: string): Array<{ key: string; engine: string; target: "local" | "hosted" | "unknown" }> {
  const found: Array<{ key: string; engine: string; target: "local" | "hosted" | "unknown" }> = [];
  for (const line of envText.split(/\r?\n/)) {
    const m = line.trim().match(/^([A-Z0-9_]*(?:DB|DATABASE|POSTGRES|PG|MYSQL|SQLITE|MONGO|REDIS|SUPABASE)[A-Z0-9_]*)\s*=\s*(.*)$/i);
    if (!m) continue;
    const [, key, rawVal] = m;
    const val = rawVal.toLowerCase();
    const engine = /mongo/i.test(key) || val.includes("mongodb") ? "MongoDB"
      : /redis/i.test(key) || val.includes("redis") ? "Redis"
      : /supabase/i.test(key) || val.includes("supabase") ? "Supabase (Postgres)"
      : /postgres|pg/i.test(key) || val.includes("postgres") ? "PostgreSQL"
      : /sqlite/i.test(key) || val.endsWith(".db") || val.endsWith(".sqlite") ? "SQLite"
      : /mysql|maria/i.test(key) || val.includes("mysql") ? "MySQL/MariaDB"
      : "Unknown";
    const target = !val ? "unknown"
      : /127\.0\.0\.1|localhost|\.db$|\.sqlite$/i.test(val) ? "local" : "hosted";
    found.push({ key, engine, target });
  }
  return found;
}

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function loadIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    return [
      { src: `data:image/svg+xml;base64,${svg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch { return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }]; }
}

const server = new McpServer({
  name: "faber-migrate",
  title: "Faber Migrate",
  version: "1.0.0",
  description: "SQL & NoSQL migration manager: scans project connections first (masked), lists, adds, updates, and deletes migrations with confirm-first safety.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-migrate",
  icons: loadIcons(),
});

server.tool("migrate_detect_connections", "Scan .env files in a project for local and hosted SQL/NoSQL database connections (never prints raw credentials).", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const envFiles = [".env", ".env.local", ".env.development", ".env.example"].filter((f) => existsSync(path.join(root, f)));
  const connections = envFiles.flatMap((file) =>
    detectDbKeys(readFileSync(path.join(root, file), "utf8")).map((item) => ({ file, ...item })),
  );
  return jsonResult({ root, envFilesScanned: envFiles, connections });
});

server.tool("migrate_list", "List migration files across common SQL/NoSQL migration directories.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const dirs = ["migrations", "database/migrations", "prisma/migrations", "drizzle"].filter((d) => existsSync(path.join(root, d)));
  const files = dirs.flatMap((d) => readdirSync(path.join(root, d)).map((f) => `${d}/${f}`));
  return jsonResult({ root, migrationDirs: dirs, count: files.length, files });
});

server.tool("migrate_add", "Create a new timestamped SQL or NoSQL migration file.", {
  name: z.string().regex(/^[a-zA-Z0-9_-]+$/),
  kind: z.enum(["sql", "nosql"]).default("sql"),
  content: z.string().default(""),
  migrationsDir: z.string().default("migrations"),
  dir: z.string().default("."),
}, async ({ name, kind, content, migrationsDir, dir }) => {
  const targetDir = path.resolve(dir, migrationsDir);
  mkdirSync(targetDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14);
  const ext = kind === "sql" ? "sql" : "mjs";
  const fileName = `${stamp}_${name}.${ext}`;
  const fullPath = path.join(targetDir, fileName);
  const template = content || (kind === "sql"
    ? `-- Migration: ${name}\n-- UP\n\n-- DOWN\n`
    : `// NoSQL Migration: ${name}\nexport async function up(db) {\n  // TODO: implement migration\n}\nexport async function down(db) {\n  // TODO: rollback migration\n}\n`);
  writeFileSync(fullPath, template, "utf8");
  return jsonResult({ created: true, file: path.relative(path.resolve(dir), fullPath).replace(/\\/g, "/"), kind });
});

server.tool("migrate_update", "RISKY: Overwrite an existing migration file. Ask the user to confirm first, then pass confirm: true.", {
  file: z.string(),
  content: z.string(),
  confirm: z.boolean().default(false),
}, async ({ file, content, confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Updates existing migration '${file}'.`, message: "Ask the user to confirm before retrying migrate_update with confirm: true." });
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Migration file not found: ${file}` });
  writeFileSync(target, content, "utf8");
  return jsonResult({ updated: true, file });
});

server.tool("migrate_delete", "RISKY: Permanently delete a migration file. Ask the user to confirm first, then pass confirm: true.", {
  file: z.string(),
  confirm: z.boolean().default(false),
}, async ({ file, confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Permanently deletes migration '${file}'.`, message: "Ask the user to confirm before retrying migrate_delete with confirm: true." });
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Migration file not found: ${file}` });
  unlinkSync(target);
  return jsonResult({ deleted: true, file });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
