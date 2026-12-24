#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-qa-database/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor"]);

export interface DbQaFinding {
  file: string;
  line: number;
  category: string;
  severity: "error" | "warn" | "info";
  message: string;
}

export function auditDbContent(file: string, text: string): DbQaFinding[] {
  const findings: DbQaFinding[] = [];
  const lines = text.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ln = i + 1;
    if (/SELECT\s+\*\s+FROM/i.test(line)) {
      findings.push({ file, line: ln, category: "performance", severity: "warn", message: "Avoid `SELECT *`; select only needed columns for performance and safety." });
    }
    if (/(?:SELECT|INSERT|UPDATE|DELETE).*\$\{/.test(line)) {
      findings.push({ file, line: ln, category: "sql-injection", severity: "error", message: "Potential unparameterized SQL template interpolation detected." });
    }
    if (/ObjectId\b/.test(line) && !/ref\s*:/i.test(text)) {
      findings.push({ file, line: ln, category: "nosql-relation", severity: "info", message: "NoSQL ObjectId found without explicit `ref:` relation metadata." });
    }
  }

  if (/CREATE\s+TABLE\b/i.test(text)) {
    if (!/FOREIGN\s+KEY|REFERENCES\b/i.test(text) && /\b\w+_id\b/i.test(text)) {
      findings.push({ file, line: 1, category: "foreign-keys", severity: "warn", message: "Detected `*_id` column(s) without `FOREIGN KEY` / `REFERENCES` constraint." });
    }
    if (!/CREATE\s+(?:UNIQUE\s+)?INDEX\b/i.test(text) && lines.length > 25) {
      findings.push({ file, line: 1, category: "indexes", severity: "info", message: "No explicit `CREATE INDEX` found in schema file." });
    }
    if (/supabase|postgres|auth\.users/i.test(file + "\n" + text) && !/ENABLE\s+ROW\s+LEVEL\s+SECURITY/i.test(text)) {
      findings.push({ file, line: 1, category: "rls-security", severity: "error", message: "Postgres/Supabase SQL detected without `ENABLE ROW LEVEL SECURITY`." });
    }
  }
  return findings;
}

function walkDb(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkDb(full, out, depth + 1);
    else if (/\.(sql|prisma|ts|js|py|php)$/i.test(e.name)) out.push(full);
  }
  return out;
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
  name: "faber-qa-database",
  title: "Faber QA Database",
  version: "1.0.0",
  description: "Strict SQL & NoSQL QA auditor for relational integrity, foreign keys, indexes, RLS security, parameterized queries, migrations, and optional backup checks.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-qa-database",
  icons: loadIcons(),
});

server.tool("qa_db_scan", "Audit SQL/NoSQL schemas and queries for relations, foreign keys, indexes, RLS policies, SQL injection, and migrations. Ask user before setting checkBackup: true.", {
  dir: z.string().default("."),
  checkBackup: z.boolean().default(false).describe("Optional — only true if user confirms they want backup verification"),
  maxFindings: z.number().int().min(10).max(500).default(120),
}, async ({ dir, checkBackup, maxFindings }) => {
  const root = path.resolve(dir);
  const files = walkDb(root);
  const findings: DbQaFinding[] = [];
  for (const f of files) {
    findings.push(...auditDbContent(path.relative(root, f).replace(/\\/g, "/"), readFileSync(f, "utf8")));
  }
  const hasMigrations = ["migrations", "prisma/migrations", "drizzle", "database/migrations"].some((p) => existsSync(path.join(root, p)));
  const backupDirs = checkBackup
    ? ["backups", "snapshots", "exports", "dumps"].filter((p) => existsSync(path.join(root, p)))
    : null;
  return jsonResult({
    root,
    scannedFiles: files.length,
    hasMigrations,
    backupCheck: checkBackup ? { checked: true, foundDirs: backupDirs } : { checked: false, note: "Optional — ask user if they want to verify backups." },
    totalFindings: findings.length,
    findings: findings.slice(0, maxFindings),
  });
});

server.tool("qa_db_checklist", "Return the strict SQL & NoSQL database QA checklist (relations, FKs, RLS, indexes, security, migrations, optional backups).", {}, async () => jsonResult({
  categories: [
    "Relational Integrity (SQL & NoSQL): explicit foreign keys / REFERENCES in SQL, ref/relation links in NoSQL schemas, consistent naming",
    "Security & RLS: parameterized queries (zero string interpolation), least-privilege DB users, ENABLE ROW LEVEL SECURITY + policies on Supabase/Postgres",
    "Performance & Indexes: index foreign keys and hot filter columns, avoid SELECT *, paginate large queries",
    "Migrations: versioned migration scripts under migrations/ with rollback/down plan",
    "Backups (optional): ask the user if they want backup presence checked — skip if refused",
  ],
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
