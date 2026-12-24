#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-qa-server/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__"]);

export interface ServerQaFinding {
  file: string;
  line: number;
  category: string;
  severity: "error" | "warn" | "info";
  message: string;
}

export function auditServerCode(file: string, text: string, checkOop = false): ServerQaFinding[] {
  const findings: ServerQaFinding[] = [];
  const lines = text.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ln = i + 1;

    if (/\b(?:readFileSync|writeFileSync|execSync|spawnSync)\s*\(/.test(line)) {
      findings.push({ file, line: ln, category: "blocking-io", severity: "warn", message: "Blocking sync I/O detected; avoid inside request handlers to prevent traffic jams." });
    }
    if (/\bfetch\s*\(/.test(line) && !/timeout|AbortSignal|signal/i.test(lines.slice(i, i + 6).join(" "))) {
      findings.push({ file, line: ln, category: "fetch-timeout", severity: "warn", message: "fetch() without AbortSignal/timeout can hang connections under load." });
    }
    if (/for\s*\([^)]*\)\s*\{[^}]*\bawait\b/.test(line) || (/\bfor\s*\(/.test(line) && /\bawait\b/.test(lines[i + 1] || ""))) {
      findings.push({ file, line: ln, category: "n-plus-one-loop", severity: "warn", message: "Sequential `await` inside loop detected; consider batching or `Promise.all` for faster throughput." });
    }
    if (/catch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(line)) {
      findings.push({ file, line: ln, category: "error-handling", severity: "error", message: "Empty catch block hides server failures." });
    }
    if (/app\.use\(\s*cors\(\s*\)\s*\)/.test(line)) {
      findings.push({ file, line: ln, category: "security", severity: "warn", message: "Wildcard `cors()` allows any origin; restrict origins in production." });
    }
  }

  if (checkOop && !/\bclass\s+[A-Z]/.test(text) && lines.length > 60) {
    findings.push({ file, line: 1, category: "oop-optional", severity: "info", message: "No OOP class structure detected (optional check requested by user)." });
  }
  return findings;
}

function walkServer(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkServer(full, out, depth + 1);
    else if (/\.(ts|js|mjs|cjs|py|php|go|rs|java|cs)$/i.test(e.name)) out.push(full);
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
  name: "faber-qa-server",
  title: "Faber QA Server",
  version: "1.0.0",
  description: "Strict backend QA auditor for fast fetch, traffic jams, blocking I/O, N+1 loops, caching/rate limits, structure, and optional OOP checks.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-qa-server",
  icons: loadIcons(),
});

server.tool("qa_server_scan", "Audit backend code for slow fetch, blocking I/O, traffic bottlenecks, empty catches, wildcard CORS, and optional OOP structure (ask user before setting checkOop: true).", {
  dir: z.string().default("."),
  checkOop: z.boolean().default(false).describe("Optional — only true if user explicitly wants an OOP architecture check"),
  maxFindings: z.number().int().min(10).max(500).default(120),
}, async ({ dir, checkOop, maxFindings }) => {
  const root = path.resolve(dir);
  const files = walkServer(root);
  const findings: ServerQaFinding[] = [];
  for (const f of files) {
    findings.push(...auditServerCode(path.relative(root, f).replace(/\\/g, "/"), readFileSync(f, "utf8"), checkOop));
  }
  const byCategory: Record<string, number> = {};
  for (const f of findings) byCategory[f.category] = (byCategory[f.category] || 0) + 1;
  return jsonResult({
    root,
    scannedFiles: files.length,
    checkOopApplied: checkOop,
    oopNote: checkOop ? "OOP check enabled." : "OOP check skipped (optional — ask user first if they want to verify OOP).",
    totalFindings: findings.length,
    byCategory,
    findings: findings.slice(0, maxFindings),
  });
});

server.tool("qa_server_checklist", "Return the strict backend server QA checklist (fast fetch, concurrency, caching, rate limits, structure, security, optional OOP).", {}, async () => jsonResult({
  categories: [
    "Fast Fetch & Concurrency: timeouts/AbortSignal on external HTTP calls, Promise.all for independent I/O, avoid blocking sync calls in request path",
    "Traffic & Load Safety: rate limiting, pagination/limits on list endpoints, HTTP/response caching, connection pooling",
    "Reliability & Errors: structured error handling, no empty catches, graceful shutdown, health endpoint",
    "Security: strict CORS origins, input validation (Zod/Pydantic/etc.), masked logs, auth middleware on protected routes",
    "Structure: clean separation of routes/controllers/services/models (ask user if they want an OOP check — skip if refused)",
  ],
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
