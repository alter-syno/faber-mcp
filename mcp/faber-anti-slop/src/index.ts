#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-anti-slop/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__"]);

export interface SlopFinding {
  file: string;
  line: number;
  rule: string;
  snippet: string;
}

const RULES: Array<{ name: string; rx: RegExp }> = [
  { name: "todo-fixme", rx: /\b(TODO|FIXME|HACK|XXX)\b/ },
  { name: "console-log", rx: /\bconsole\.log\s*\(/ },
  { name: "empty-catch", rx: /catch\s*(?:\([^)]*\))?\s*\{\s*\}/ },
  { name: "placeholder-copy", rx: /\b(lorem ipsum|your[_ -]?api[_ -]?key[_ -]?here|example\.com\/placeholder|replace me)\b/i },
  { name: "ts-any", rx: /:\s*any\b/ },
  { name: "ts-ignore", rx: /@ts-(ignore|nocheck)/ },
];

export function scanTextForSlop(file: string, text: string): SlopFinding[] {
  const findings: SlopFinding[] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const rule of RULES) {
      if (rule.rx.test(line)) {
        findings.push({ file, line: i + 1, rule: rule.name, snippet: line.trim().slice(0, 140) });
      }
    }
  }
  return findings;
}

function walk(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out, depth + 1);
    else if (/\.(ts|tsx|js|jsx|mjs|cjs|py|php|html|css)$/i.test(e.name)) out.push(full);
  }
  return out;
}

function loadIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    return [
      { src: `data:image/svg+xml;base64,${svg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch {
    return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }];
  }
}

const server = new McpServer({
  name: "faber-anti-slop",
  title: "Faber Anti-Slop",
  version: "1.0.0",
  description: "Audit codebases for AI-generated slop, debug leftovers, empty catches, placeholders, and @ts-ignore / any.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-anti-slop",
  icons: loadIcons(),
});

server.tool(
  "scan_slop",
  "Scan a directory for AI-generated slop signals (TODO/FIXME, console.log, empty catch, placeholder copy, : any, @ts-ignore). Reports findings without modifying files.",
  {
    dir: z.string().default("."),
    maxFindings: z.number().int().min(10).max(500).default(100),
  },
  async ({ dir, maxFindings }) => {
    const root = path.resolve(dir);
    const files = walk(root);
    const allFindings: SlopFinding[] = [];
    const oversizedFiles: Array<{ file: string; lines: number }> = [];
    for (const f of files) {
      const text = readFileSync(f, "utf8");
      const rel = path.relative(root, f).replace(/\\/g, "/");
      const lineCount = text.split(/\r?\n/).length;
      if (lineCount > 500) oversizedFiles.push({ file: rel, lines: lineCount });
      allFindings.push(...scanTextForSlop(rel, text));
    }
    const counts: Record<string, number> = {};
    for (const f of allFindings) counts[f.rule] = (counts[f.rule] || 0) + 1;
    return {
      content: [{
        type: "text" as const,
        text: JSON.stringify({
          scannedFiles: files.length,
          totalFindings: allFindings.length,
          countsByRule: counts,
          oversizedFiles,
          findings: allFindings.slice(0, maxFindings),
        }, null, 2),
      }],
    };
  },
);

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
