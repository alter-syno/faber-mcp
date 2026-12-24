#!/usr/bin/env node
import { readFileSync, statSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-optimizer/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__"]);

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
  } catch {
    return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }];
  }
}

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export function chunkTasks<T>(items: T[], perPhase = 3): Array<{ phase: number; items: T[] }> {
  const size = Math.max(1, perPhase);
  const phases: Array<{ phase: number; items: T[] }> = [];
  for (let i = 0; i < items.length; i += size) {
    phases.push({ phase: phases.length + 1, items: items.slice(i, i + size) });
  }
  return phases;
}

function walk(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out, depth + 1);
    else if (/\.(ts|tsx|js|jsx|py|php|rs|go|java|cs|md|json|sql|css|html)$/i.test(e.name)) out.push(full);
  }
  return out;
}

const server = new McpServer({
  name: "faber-optimizer",
  title: "Faber Optimizer",
  version: "1.0.0",
  description: "Token estimation, file footprint auditing, and sequential phase planning for AI coding agents.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-optimizer",
  icons: loadIcons(),
});

server.tool(
  "estimate_tokens",
  "Estimate approximate LLM token count for a string or prompt payload.",
  { text: z.string() },
  async ({ text }) => jsonResult({ chars: text.length, estimatedTokens: estimateTokens(text) }),
);

server.tool(
  "plan_phases",
  "Chop a list of tasks into sequential phases (default 3 tasks/phase) to avoid hitting context or rate limits.",
  {
    tasks: z.array(z.string()).min(1),
    tasksPerPhase: z.number().int().min(1).max(10).default(3),
  },
  async ({ tasks, tasksPerPhase }) => jsonResult({
    totalTasks: tasks.length,
    totalPhases: Math.ceil(tasks.length / tasksPerPhase),
    phases: chunkTasks(tasks, tasksPerPhase),
  }),
);

server.tool(
  "audit_context_budget",
  "Scan a directory and rank the largest source files by estimated token footprint.",
  {
    dir: z.string().default("."),
    top: z.number().int().min(1).max(50).default(15),
  },
  async ({ dir, top }) => {
    const root = path.resolve(dir);
    const files = walk(root).map((f) => {
      const bytes = statSync(f).size;
      return {
        file: path.relative(root, f).replace(/\\/g, "/"),
        bytes,
        estimatedTokens: Math.ceil(bytes / 4),
      };
    });
    files.sort((a, b) => b.estimatedTokens - a.estimatedTokens);
    const totalTokens = files.reduce((s, f) => s + f.estimatedTokens, 0);
    return jsonResult({ root, totalFiles: files.length, totalEstimatedTokens: totalTokens, largest: files.slice(0, top) });
  },
);

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
