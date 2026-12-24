#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-clean-code/icons/logo.svg";

export function scanCodeCleanliness(text: string): {
  trailingWhitespaceLines: number;
  tabIndentLines: number;
  multiBlankBlocks: number;
  singleLineComments: number;
  duplicateImports: string[];
} {
  const lines = text.split(/\r?\n/);
  let trailingWhitespaceLines = 0;
  let tabIndentLines = 0;
  let multiBlankBlocks = 0;
  let singleLineComments = 0;
  const imports = new Set<string>();
  const duplicateImports: string[] = [];
  let blankRun = 0;

  for (const line of lines) {
    if (/[ \t]+$/.test(line)) trailingWhitespaceLines++;
    if (/^\t+/.test(line)) tabIndentLines++;
    if (line.trim() === "") {
      blankRun++;
      if (blankRun === 2) multiBlankBlocks++;
    } else {
      blankRun = 0;
    }
    if (/^\s*\/\/(?!\/)/.test(line)) singleLineComments++;
    const imp = line.trim();
    if (/^import\s.+from\s+["'][^"']+["'];?$/.test(imp)) {
      if (imports.has(imp)) duplicateImports.push(imp);
      else imports.add(imp);
    }
  }
  return { trailingWhitespaceLines, tabIndentLines, multiBlankBlocks, singleLineComments, duplicateImports };
}

export function formatCodeClean(text: string, stripComments = false): string {
  const seenImports = new Set<string>();
  const out: string[] = [];
  let blankRun = 0;
  for (const raw of text.replace(/\r\n/g, "\n").split("\n")) {
    let line = raw.replace(/[ \t]+$/g, "").replace(/^\t+/, (m) => "  ".repeat(m.length));
    const trimmed = line.trim();
    if (stripComments && /^\/\/(?!\/| @ts-)/.test(trimmed)) continue;
    if (/^import\s.+from\s+["'][^"']+["'];?$/.test(trimmed)) {
      if (seenImports.has(trimmed)) continue;
      seenImports.add(trimmed);
    }
    if (trimmed === "") {
      blankRun++;
      if (blankRun > 1) continue;
    } else {
      blankRun = 0;
    }
    out.push(line);
  }
  return out.join("\n").trimEnd() + "\n";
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
  name: "faber-clean-code",
  title: "Faber Clean Code",
  version: "1.0.0",
  description: "Low-token clean-code auditor and Prettier-style formatter (indentation, spacing, blank lines, duplicate imports, redundant comments).",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-clean-code",
  icons: loadIcons(),
});

server.tool("clean_scan_file", "Scan a source file for formatting, spacing, tab indentation, multi-blank blocks, duplicate imports, and redundant comments.", {
  file: z.string(),
}, async ({ file }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `File not found: ${file}` });
  return jsonResult({ file, ...scanCodeCleanliness(readFileSync(target, "utf8")) });
});

server.tool("clean_format_file", "RISKY: Format a file in-place (2-space indent, trim trailing spaces, collapse blanks, dedupe imports, optional strip comments). Ask user before setting confirm: true.", {
  file: z.string(),
  stripComments: z.boolean().default(false),
  confirm: z.boolean().default(false),
}, async ({ file, stripComments, confirm }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `File not found: ${file}` });
  const before = readFileSync(target, "utf8");
  const after = formatCodeClean(before, stripComments);
  if (!confirm) {
    return jsonResult({
      confirmationRequired: true,
      file,
      changed: before !== after,
      beforeBytes: before.length,
      afterBytes: after.length,
      message: "Ask the user to confirm before retrying clean_format_file with confirm: true.",
    });
  }
  writeFileSync(target, after, "utf8");
  return jsonResult({ formatted: true, file, changed: before !== after, savedBytes: before.length - after.length });
});

server.tool("clean_checklist", "Return the concise clean-code and formatting checklist.", {}, async () => jsonResult({
  rules: [
    "Consistent 2-space indentation, zero trailing spaces, single trailing newline",
    "Collapse consecutive blank lines to at most 1",
    "Deduplicate identical imports and remove unused code/redundancy",
    "Remove obvious/redundant comments; keep code self-documenting and semantic",
    "Preserve logic, public APIs, and directive comments (@ts-expect-error, eslint-disable)",
  ],
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
