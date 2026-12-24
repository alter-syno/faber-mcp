#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-logs/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next"]);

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

function walkLogs(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 4 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkLogs(full, out, depth + 1);
    else if (/\.(log|jsonl)$/i.test(e.name)) out.push(full);
  }
  return out;
}

export function groupErrors(text: string): Array<{ message: string; count: number }> {
  const counts = new Map<string, number>();
  for (const line of text.split(/\r?\n/)) {
    if (/\b(ERROR|FATAL|EXCEPTION|WARN)\b/i.test(line)) {
      const key = line.replace(/\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?/g, "<ts>").trim().slice(0, 140);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return [...counts.entries()].map(([message, count]) => ({ message, count })).sort((a, b) => b.count - a.count);
}

const server = new McpServer({
  name: "faber-logs",
  title: "Faber Logs",
  version: "1.0.0",
  description: "Local log viewer and error triage MCP server (discover, tail, filter, group errors, confirm-first truncate).",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-logs",
  icons: loadIcons(),
});

server.tool("logs_discover", "Find .log and .jsonl files inside a project directory.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  return jsonResult({ root, files: walkLogs(root).map((f) => path.relative(root, f).replace(/\\/g, "/")) });
});

server.tool("logs_tail", "Return the last N lines of a log file.", {
  file: z.string(),
  lines: z.number().int().min(1).max(300).default(50),
}, async ({ file, lines }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Log file not found: ${file}` });
  const all = readFileSync(target, "utf8").split(/\r?\n/);
  return jsonResult({ file, totalLines: all.length, tail: all.slice(-lines) });
});

server.tool("logs_filter", "Filter log lines matching a keyword or severity (ERROR, WARN, INFO).", {
  file: z.string(),
  pattern: z.string().default("ERROR"),
  maxMatches: z.number().int().min(1).max(200).default(50),
}, async ({ file, pattern, maxMatches }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Log file not found: ${file}` });
  const rx = new RegExp(pattern, "i");
  const matches = readFileSync(target, "utf8").split(/\r?\n/).filter((l) => rx.test(l));
  return jsonResult({ file, pattern, totalMatches: matches.length, matches: matches.slice(-maxMatches) });
});

server.tool("logs_group_errors", "Group repeated ERROR/FATAL/EXCEPTION/WARN lines with occurrence counts.", {
  file: z.string(),
}, async ({ file }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Log file not found: ${file}` });
  const groups = groupErrors(readFileSync(target, "utf8"));
  return jsonResult({ file, uniqueErrors: groups.length, groups: groups.slice(0, 30) });
});

server.tool("logs_truncate", "RISKY: Clear all contents of a log file. Ask the user to confirm first, then pass confirm: true.", {
  file: z.string(),
  confirm: z.boolean().default(false),
}, async ({ file, confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Clears all contents of '${file}'.`, message: "Ask the user to confirm before retrying logs_truncate with confirm: true." });
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `Log file not found: ${file}` });
  writeFileSync(target, "", "utf8");
  return jsonResult({ truncated: true, file });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
