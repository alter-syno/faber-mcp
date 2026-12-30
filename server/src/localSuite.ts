import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import tls from "node:tls";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

interface LocalSkill {
  name: string;
  description: string;
  content: string;
}

function parseFrontmatter(raw: string): { name?: string; description?: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const meta: { name?: string; description?: string } = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key === "name") meta.name = val;
    if (key === "description") meta.description = val;
  }
  return meta;
}

function loadSuiteSkills(skillsDir: string): Map<string, LocalSkill> {
  const map = new Map<string, LocalSkill>();
  if (!existsSync(skillsDir)) return map;

  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillDir = path.join(skillsDir, entry.name);
    const skillPath = path.join(skillDir, "SKILL.md");
    if (!existsSync(skillPath)) continue;

    const rawSkill = readFileSync(skillPath, "utf8");
    const fm = parseFrontmatter(rawSkill);
    const name = (fm.name || entry.name).trim();
    const description = (fm.description || `Faber MCP local skill: ${name}`).trim();

    let content = rawSkill.trim();
    const rulesPath = path.join(skillDir, "references", "rules.md");
    if (existsSync(rulesPath)) {
      const rules = readFileSync(rulesPath, "utf8").trim();
      if (rules) {
        content += `\n\n---\n\n${rules}`;
      }
    }

    map.set(name, { name, description, content });
  }
  return map;
}

function jsonText(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", "target", "vendor", "__pycache__", ".venv"]);

function walkFiles(dir: string, maxFiles = 400): string[] {
  const out: string[] = [];
  const stack = [path.resolve(dir)];
  while (stack.length > 0 && out.length < maxFiles) {
    const cur = stack.pop()!;
    let entries;
    try {
      entries = readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (out.length >= maxFiles) break;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) {
        if (!SKIP_DIRS.has(e.name)) stack.push(full);
      } else {
        out.push(full);
      }
    }
  }
  return out;
}

function safeGit(cwd: string, args: string[]): string {
  return execFileSync("git", args, { cwd: path.resolve(cwd), encoding: "utf8", timeout: 8000 }).trim();
}

function registerLocalDevTools(server: McpServer, suiteName: string): void {
  if (suiteName === "faber-git") {
    server.tool(
      "git_status_summary",
      "Read-only local Git status, current branch, and ahead/behind summary.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        try {
          const branch = safeGit(cwd, ["rev-parse", "--abbrev-ref", "HEAD"]);
          const status = safeGit(cwd, ["status", "--short"]);
          const lastCommit = safeGit(cwd, ["log", "-1", "--oneline"]);
          return jsonText({ cwd: path.resolve(cwd), branch, lastCommit, dirty: Boolean(status), changes: status ? status.split(/\r?\n/) : [] });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    server.tool(
      "git_diff_stat",
      "Show read-only git diff --stat for unstaged or staged changes.",
      { cwd: z.string().default("."), staged: z.boolean().default(false) },
      async ({ cwd, staged }) => {
        try {
          const args = staged ? ["diff", "--cached", "--stat"] : ["diff", "--stat"];
          return jsonText({ cwd: path.resolve(cwd), staged, stat: safeGit(cwd, args) || "(no changes)" });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    server.tool(
      "git_branch_list",
      "List local Git branches and stashes (read-only).",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        try {
          const branches = safeGit(cwd, ["branch", "--list"]).split(/\r?\n/).filter(Boolean);
          const stashes = safeGit(cwd, ["stash", "list"]).split(/\r?\n/).filter(Boolean);
          return jsonText({ cwd: path.resolve(cwd), branches, stashes });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    return;
  }

  if (suiteName === "faber-test") {
    server.tool(
      "test_detect_runner",
      "Auto-detect local test frameworks (Vitest, Jest, Playwright, Pytest, Go, Cargo) and test files.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const detected: string[] = [];
        const pkgPath = path.join(root, "package.json");
        if (existsSync(pkgPath)) {
          const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string>; scripts?: Record<string, string> };
          const deps = { ...pkg.dependencies, ...pkg.devDependencies };
          for (const fw of ["vitest", "jest", "@playwright/test", "mocha", "cypress"]) {
            if (deps[fw]) detected.push(fw);
          }
        }
        if (existsSync(path.join(root, "pytest.ini")) || existsSync(path.join(root, "pyproject.toml"))) detected.push("pytest");
        if (existsSync(path.join(root, "go.mod"))) detected.push("go test");
        if (existsSync(path.join(root, "Cargo.toml"))) detected.push("cargo test");
        const testFiles = walkFiles(root, 500)
          .filter((f) => /(\.test\.|\.spec\.|_test\.go$|test_.*\.py$)/i.test(path.basename(f)))
          .slice(0, 60)
          .map((f) => path.relative(root, f));
        return jsonText({ cwd: root, detectedRunners: detected, testFileCount: testFiles.length, sampleTestFiles: testFiles });
      },
    );
    return;
  }

  if (suiteName === "faber-deps") {
    server.tool(
      "deps_inspect_manifests",
      "Scan local dependency manifests and lockfiles (package.json, pyproject.toml, Cargo.toml, go.mod).",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const files = ["package.json", "bun.lock", "package-lock.json", "pnpm-lock.yaml", "yarn.lock", "requirements.txt", "pyproject.toml", "Cargo.toml", "go.mod"].filter((f) => existsSync(path.join(root, f)));
        let depCount = 0;
        let devDepCount = 0;
        if (existsSync(path.join(root, "package.json"))) {
          const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };
          depCount = Object.keys(pkg.dependencies || {}).length;
          devDepCount = Object.keys(pkg.devDependencies || {}).length;
        }
        return jsonText({ cwd: root, manifestsFound: files, npmDependencies: depCount, npmDevDependencies: devDepCount });
      },
    );
    return;
  }

  if (suiteName === "faber-perf") {
    server.tool(
      "perf_http_bench",
      "Benchmark a local HTTP endpoint (localhost/127.0.0.1 only by default) and report min/p50/p95/max latency in ms.",
      {
        url: z.string().url(),
        requests: z.number().int().min(1).max(30).default(10),
        confirmExternal: z.boolean().default(false),
      },
      async ({ url, requests, confirmExternal }) => {
        const parsed = new URL(url);
        const isLocal = ["localhost", "127.0.0.1", "::1"].includes(parsed.hostname);
        if (!isLocal && !confirmExternal) {
          return jsonText({ confirmationRequired: true, message: "External benchmark blocked by default. Ask user first, then pass confirmExternal: true." });
        }
        const times: number[] = [];
        let ok = 0;
        for (let i = 0; i < requests; i++) {
          const t0 = performance.now();
          try {
            const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
            await r.arrayBuffer();
            if (r.ok) ok++;
            times.push(Number((performance.now() - t0).toFixed(2)));
          } catch {
            times.push(-1);
          }
        }
        const valid = times.filter((t) => t >= 0).sort((a, b) => a - b);
        const pct = (p: number) => (valid.length ? valid[Math.min(valid.length - 1, Math.floor(valid.length * p))] : null);
        return jsonText({ url, requests, ok, minMs: valid[0] ?? null, p50Ms: pct(0.5), p95Ms: pct(0.95), maxMs: valid[valid.length - 1] ?? null });
      },
    );
    return;
  }

  if (suiteName === "faber-mock") {
    server.tool(
      "mock_scan_specs",
      "Find local OpenAPI/Swagger/JSON schema files to generate mock REST routes.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const specs = walkFiles(root, 400)
          .filter((f) => /(openapi|swagger|schema|mock).*\.(json|ya?ml)$/i.test(path.basename(f)))
          .map((f) => path.relative(root, f));
        return jsonText({ cwd: root, specFiles: specs });
      },
    );
    return;
  }

  if (suiteName === "faber-media") {
    server.tool(
      "media_scan_assets",
      "Scan local image/video/audio assets and flag oversized files for WebP/AVIF/MP4 optimization.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const exts = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg", ".mp4", ".mov", ".webm", ".mp3", ".wav"]);
        const assets = walkFiles(root, 500)
          .filter((f) => exts.has(path.extname(f).toLowerCase()))
          .map((f) => ({ path: path.relative(root, f), bytes: statSync(f).size }))
          .sort((a, b) => b.bytes - a.bytes);
        return jsonText({ cwd: root, totalAssets: assets.length, totalMB: Number((assets.reduce((s, a) => s + a.bytes, 0) / 1048576).toFixed(2)), largest: assets.slice(0, 25) });
      },
    );
    return;
  }

  if (suiteName === "faber-ssh") {
    server.tool(
      "ssh_list_config_hosts",
      "Safely list Host aliases from ~/.ssh/config (never reads private keys or secrets).",
      {},
      async () => {
        const cfg = path.join(os.homedir(), ".ssh", "config");
        if (!existsSync(cfg)) return jsonText({ configPath: cfg, hosts: [] });
        const hosts = readFileSync(cfg, "utf8")
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => /^Host\s+/i.test(l) && !l.includes("*"))
          .map((l) => l.replace(/^Host\s+/i, "").trim());
        return jsonText({ configPath: cfg, hostCount: hosts.length, hosts });
      },
    );
    return;
  }

  if (suiteName === "faber-cron") {
    server.tool(
      "cron_detect_configs",
      "Detect local cron, GitHub Actions schedule, Vercel cron, or systemd timer definitions in a project.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const files = walkFiles(root, 400)
          .filter((f) => /(cron|vercel\.json|\.timer$|\.github[\\/]+workflows[\\/]+.*\.ya?ml$)/i.test(f))
          .map((f) => path.relative(root, f));
        return jsonText({ cwd: root, osPlatform: process.platform, scheduleFiles: files.slice(0, 40) });
      },
    );
    return;
  }

  if (suiteName === "faber-ast") {
    server.tool(
      "ast_scan_files",
      "Scan local TS/JS/Python/Go/Rust source files for size hotspots and exported symbols.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const exts = new Set([".ts", ".tsx", ".js", ".jsx", ".py", ".go", ".rs"]);
        const rows = walkFiles(root, 400)
          .filter((f) => exts.has(path.extname(f).toLowerCase()))
          .map((f) => {
            const raw = readFileSync(f, "utf8");
            const lines = raw.split(/\r?\n/).length;
            const exports = (raw.match(/^\s*export\s+(?:async\s+)?(?:function|class|const|type|interface)\s+\w+/gm) || []).length;
            return { file: path.relative(root, f), lines, exports };
          })
          .sort((a, b) => b.lines - a.lines);
        return jsonText({ cwd: root, scannedFiles: rows.length, largestFiles: rows.slice(0, 25) });
      },
    );
    return;
  }

  if (suiteName === "faber-schema") {
    server.tool(
      "schema_find_files",
      "Discover local Prisma, GraphQL, OpenAPI, SQL, and JSON Schema files.",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const files = walkFiles(root, 500)
          .filter((f) => /(\.prisma$|\.graphql$|\.gql$|openapi.*\.ya?ml$|openapi.*\.json$|schema\.json$)/i.test(path.basename(f)))
          .map((f) => path.relative(root, f));
        return jsonText({ cwd: root, count: files.length, schemaFiles: files.slice(0, 50) });
      },
    );
    return;
  }

  if (suiteName === "faber-cert") {
    server.tool(
      "cert_inspect_host",
      "Inspect TLS certificate subject, issuer, SANs, and days until expiry for a local or specified host.",
      { host: z.string().min(1), port: z.number().int().min(1).max(65535).default(443) },
      async ({ host, port }) => {
        try {
          const info = await new Promise<Record<string, unknown>>((resolve, reject) => {
            const sock = tls.connect({ host, port, servername: host, rejectUnauthorized: false, timeout: 6000 }, () => {
              const cert = sock.getPeerCertificate();
              sock.end();
              if (!cert || !cert.valid_to) {
                reject(new Error("No peer certificate returned."));
                return;
              }
              const daysLeft = Math.round((new Date(cert.valid_to).getTime() - Date.now()) / 86_400_000);
              resolve({ host, port, subject: cert.subject, issuer: cert.issuer, validFrom: cert.valid_from, validTo: cert.valid_to, daysLeft, subjectAltName: cert.subjectaltname });
            });
            sock.on("error", reject);
            sock.on("timeout", () => { sock.destroy(); reject(new Error("TLS handshake timed out.")); });
          });
          return jsonText(info);
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    return;
  }

  if (suiteName === "faber-bench-db") {
    server.tool(
      "bench_db_analyze_sql",
      "Static SQL query performance linter (flags SELECT *, leading-wildcard LIKE, missing LIMIT, non-sargable predicates).",
      { sql: z.string().min(1) },
      async ({ sql }) => {
        const warnings: string[] = [];
        if (/select\s+\*/i.test(sql)) warnings.push("Avoid SELECT *; list only needed columns to allow covering index scans.");
        if (/like\s+['"]%/i.test(sql)) warnings.push("Leading wildcard LIKE '%...' prevents B-tree index usage (consider trigram/full-text index).");
        if (/^\s*select\b/i.test(sql) && !/\blimit\b/i.test(sql)) warnings.push("SELECT query has no LIMIT clause.");
        if (/\bwhere\b[\s\S]*\b(lower|upper|date|coalesce)\s*\(/i.test(sql)) warnings.push("Function wrapped around indexed column in WHERE may prevent index use (consider functional/expression index).");
        return jsonText({ warningsCount: warnings.length, warnings, nextStep: "Run EXPLAIN (ANALYZE, BUFFERS) on your local DB using faber-sql explain_query." });
      },
    );
    return;
  }

  if (suiteName === "faber-i18n") {
    server.tool(
      "i18n_audit_locales",
      "Compare JSON locale files in a directory for missing keys, extra keys, and {placeholder} mismatches.",
      { dir: z.string().min(1), baseLocale: z.string().default("en.json") },
      async ({ dir, baseLocale }) => {
        const root = path.resolve(dir);
        const flatten = (obj: Record<string, unknown>, prefix = ""): Record<string, string> => {
          const res: Record<string, string> = {};
          for (const [k, v] of Object.entries(obj)) {
            const key = prefix ? `${prefix}.${k}` : k;
            if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(res, flatten(v as Record<string, unknown>, key));
            else res[key] = String(v ?? "");
          }
          return res;
        };
        const basePath = path.join(root, baseLocale);
        if (!existsSync(basePath)) return jsonText({ error: `Base locale not found: ${basePath}` });
        const baseKeys = flatten(JSON.parse(readFileSync(basePath, "utf8")) as Record<string, unknown>);
        const report: Record<string, unknown> = {};
        for (const f of readdirSync(root).filter((x) => x.endsWith(".json") && x !== baseLocale)) {
          const cur = flatten(JSON.parse(readFileSync(path.join(root, f), "utf8")) as Record<string, unknown>);
          const missing = Object.keys(baseKeys).filter((k) => !(k in cur));
          const extra = Object.keys(cur).filter((k) => !(k in baseKeys));
          report[f] = { missingCount: missing.length, extraCount: extra.length, missing: missing.slice(0, 30), extra: extra.slice(0, 30) };
        }
        return jsonText({ dir: root, baseLocale, baseKeyCount: Object.keys(baseKeys).length, locales: report });
      },
    );
    return;
  }

  if (suiteName === "faber-backup") {
    server.tool(
      "backup_hash_manifest",
      "Compute a SHA-256 integrity manifest of local project files (excludes node_modules, .git, dist).",
      { cwd: z.string().default("."), maxFiles: z.number().int().min(1).max(300).default(150) },
      async ({ cwd, maxFiles }) => {
        const root = path.resolve(cwd);
        const files = walkFiles(root, maxFiles);
        const manifest = files.map((f) => ({
          file: path.relative(root, f),
          bytes: statSync(f).size,
          sha256: crypto.createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 16),
        }));
        return jsonText({ cwd: root, fileCount: manifest.length, manifest });
      },
    );
    return;
  }

  if (suiteName === "faber-sysinfo") {
    server.tool(
      "sysinfo_summary",
      "Report local OS, CPU count, RAM usage, Node version, and available dev CLI runtimes (read-only).",
      {},
      async () => {
        const probe = (bin: string, arg = "--version") => {
          try {
            return execFileSync(bin, [arg], { encoding: "utf8", timeout: 3000 }).trim().split(/\r?\n/)[0];
          } catch {
            return null;
          }
        };
        return jsonText({
          platform: process.platform,
          arch: process.arch,
          nodeVersion: process.version,
          cpus: os.cpus().length,
          totalMemGB: Number((os.totalmem() / 1073741824).toFixed(2)),
          freeMemGB: Number((os.freemem() / 1073741824).toFixed(2)),
          runtimes: {
            git: probe("git"),
            bun: probe("bun"),
            python: probe("python"),
            go: probe("go", "version"),
            cargo: probe("cargo"),
            docker: probe("docker"),
          },
        });
      },
    );
    return;
  }

  if (suiteName === "faber-regex") {
    server.tool(
      "regex_test_sample",
      "Test a regex pattern against sample text or a local file, returning match groups and simple ReDoS warnings.",
      {
        pattern: z.string().min(1),
        flags: z.string().default("g"),
        text: z.string().optional(),
        filePath: z.string().optional(),
      },
      async ({ pattern, flags, text, filePath }) => {
        try {
          const redosHint = /(\([^)]*[+*][^)]*\)[+*])/.test(pattern) ? "Possible nested-quantifier ReDoS risk detected." : null;
          const src = filePath ? readFileSync(path.resolve(filePath), "utf8").slice(0, 50_000) : (text || "");
          const re = new RegExp(pattern, flags.includes("g") ? flags : `${flags}g`);
          const matches: Array<{ match: string; index: number; groups: string[] }> = [];
          let m: RegExpExecArray | null;
          while ((m = re.exec(src)) !== null && matches.length < 40) {
            matches.push({ match: m[0], index: m.index, groups: m.slice(1) });
            if (m[0] === "") re.lastIndex++;
          }
          return jsonText({ pattern, flags, redosHint, matchCount: matches.length, matches });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    return;
  }

  if (suiteName === "faber-openapi") {
    server.tool(
      "openapi_list_endpoints",
      "Parse a local OpenAPI/Swagger JSON spec and list all paths, HTTP methods, and summaries.",
      { specPath: z.string().min(1) },
      async ({ specPath }) => {
        try {
          const full = path.resolve(specPath);
          const raw = JSON.parse(readFileSync(full, "utf8")) as { info?: { title?: string; version?: string }; paths?: Record<string, Record<string, { summary?: string }>> };
          const endpoints: Array<{ method: string; path: string; summary: string }> = [];
          for (const [p, methods] of Object.entries(raw.paths || {})) {
            for (const [m, meta] of Object.entries(methods || {})) {
              if (["get", "post", "put", "patch", "delete", "head", "options"].includes(m.toLowerCase())) {
                endpoints.push({ method: m.toUpperCase(), path: p, summary: meta?.summary || "" });
              }
            }
          }
          return jsonText({ specPath: full, title: raw.info?.title || "", version: raw.info?.version || "", count: endpoints.length, endpoints: endpoints.slice(0, 80) });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
    return;
  }

  if (suiteName === "faber-fonts") {
    server.tool(
      "fonts_scan_assets",
      "Scan local .woff2/.woff/.ttf/.otf font assets and flag heavy unsubsetted files (>100 KB).",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const exts = new Set([".woff2", ".woff", ".ttf", ".otf"]);
        const fonts = walkFiles(root, 500)
          .filter((f) => exts.has(path.extname(f).toLowerCase()))
          .map((f) => {
            const bytes = statSync(f).size;
            return { file: path.relative(root, f), ext: path.extname(f).toLowerCase(), kb: Number((bytes / 1024).toFixed(1)), heavy: bytes > 100 * 1024 };
          })
          .sort((a, b) => b.kb - a.kb);
        return jsonText({ cwd: root, count: fonts.length, heavyCount: fonts.filter((f) => f.heavy).length, fonts: fonts.slice(0, 40) });
      },
    );
    return;
  }

  if (suiteName === "faber-scaffold") {
    server.tool(
      "scaffold_audit_hygiene",
      "Check a local project root for standard engineering hygiene files (README, LICENSE, .gitignore, .editorconfig, .env.example, CI).",
      { cwd: z.string().default(".") },
      async ({ cwd }) => {
        const root = path.resolve(cwd);
        const checks = ["README.md", "LICENSE", ".gitignore", ".editorconfig", ".env.example", ".nvmrc", "CONTRIBUTING.md", ".github/workflows"];
        const present: string[] = [];
        const missing: string[] = [];
        for (const c of checks) {
          if (existsSync(path.join(root, c))) present.push(c);
          else missing.push(c);
        }
        return jsonText({ cwd: root, present, missing });
      },
    );
    return;
  }

  if (suiteName === "faber-diff") {
    server.tool(
      "diff_json_keys",
      "Compare two local JSON files structurally (added, removed, changed keys) while masking secret-like values.",
      { fileA: z.string().min(1), fileB: z.string().min(1) },
      async ({ fileA, fileB }) => {
        try {
          const isSecret = (k: string) => /(secret|token|password|passwd|apikey|api_key|private|auth|cookie)/i.test(k);
          const flatten = (obj: Record<string, unknown>, prefix = ""): Record<string, unknown> => {
            const res: Record<string, unknown> = {};
            for (const [k, v] of Object.entries(obj)) {
              const key = prefix ? `${prefix}.${k}` : k;
              if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(res, flatten(v as Record<string, unknown>, key));
              else res[key] = isSecret(key) ? "***MASKED***" : v;
            }
            return res;
          };
          const a = flatten(JSON.parse(readFileSync(path.resolve(fileA), "utf8")) as Record<string, unknown>);
          const b = flatten(JSON.parse(readFileSync(path.resolve(fileB), "utf8")) as Record<string, unknown>);
          const added = Object.keys(b).filter((k) => !(k in a));
          const removed = Object.keys(a).filter((k) => !(k in b));
          const changed = Object.keys(a).filter((k) => k in b && JSON.stringify(a[k]) !== JSON.stringify(b[k]));
          return jsonText({ fileA: path.resolve(fileA), fileB: path.resolve(fileB), added, removed, changed });
        } catch (err) {
          return jsonText({ error: err instanceof Error ? err.message : String(err) });
        }
      },
    );
  }
}

export async function runLocalSuiteServer(entryFileUrl: string): Promise<void> {
  const entryDir = path.dirname(fileURLToPath(entryFileUrl));
  const pkgDir = path.resolve(entryDir, "..");
  const pkgJsonPath = path.join(pkgDir, "package.json");
  const pkg = existsSync(pkgJsonPath)
    ? (JSON.parse(readFileSync(pkgJsonPath, "utf8")) as { name?: string; version?: string; description?: string })
    : {};

  const suiteName = pkg.name || path.basename(pkgDir);
  const suiteVersion = pkg.version || "1.0.0";
  const suiteDesc = pkg.description || `Faber MCP local suite: ${suiteName}`;
  const skills = loadSuiteSkills(path.join(pkgDir, "skills"));

  const server = new McpServer(
    {
      name: suiteName,
      version: suiteVersion,
      description: suiteDesc,
    },
    {
      instructions: [
        `${suiteName} (Faber MCP Local Suite by alter-syno) — ${skills.size} local skills available offline.`,
        "Call `list_skills` or `search_skills` to discover skills in this suite, and `get_skill` to load the full SKILL.md + rules.md before answering.",
        "Always follow the Ask-First Q&A Gate when key user details are missing, verify live facts when online, and never invent unverified claims.",
      ].join("\n"),
    },
  );

  registerLocalDevTools(server, suiteName);

  server.tool(
    "list_skills",
    `List all ${skills.size} local skills bundled in ${suiteName}.`,
    {},
    async () =>
      jsonText({
        suite: suiteName,
        count: skills.size,
        skills: [...skills.values()]
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((s) => ({ name: s.name, description: s.description })),
      }),
  );

  server.tool(
    "search_skills",
    `Search the ${skills.size} local skills in ${suiteName} by keyword.`,
    { query: z.string().min(1) },
    async ({ query }) => {
      const q = query.toLowerCase();
      const matches = [...skills.values()]
        .filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
        .map((s) => ({ name: s.name, description: s.description }));
      return jsonText({ suite: suiteName, query, count: matches.length, matches });
    },
  );

  server.tool(
    "get_skill",
    `Load the full SKILL.md and rules.md instructions for a skill in ${suiteName} (defaults to '${suiteName}' router if name is omitted).`,
    { name: z.string().optional() },
    async ({ name }) => {
      const target = (name || suiteName).trim();
      const skill = skills.get(target);
      if (!skill) {
        return jsonText({
          error: `Skill '${target}' not found in ${suiteName}.`,
          available: [...skills.keys()].sort(),
        });
      }
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  for (const skill of [...skills.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    server.registerPrompt(
      skill.name,
      {
        title: skill.name,
        description: skill.description,
        argsSchema: {
          request: z.string().optional().describe("What you want help with using this skill."),
        },
      },
      async ({ request }) => ({
        messages: [
          {
            role: "user" as const,
            content: {
              type: "text" as const,
              text: `${skill.content}\n\n---\n\nUser request: ${request?.trim() || "Follow this skill and ask what I need help with."}`,
            },
          },
        ],
      }),
    );
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
