#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-assets/icons/logo.svg";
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

function walk(dir: string, rx: RegExp, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, rx, out, depth + 1);
    else if (rx.test(e.name)) out.push(full);
  }
  return out;
}

export function minifySvg(svg: string): string {
  return svg
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s{2,}/g, " ")
    .replace(/>\s+</g, "><")
    .trim();
}

export function findMissingAlt(text: string): number {
  let missing = 0;
  for (const m of text.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(m[0])) missing++;
  }
  return missing;
}

const server = new McpServer({
  name: "faber-assets",
  title: "Faber Assets",
  version: "1.0.0",
  description: "Local media & SVG asset inspector, SVG minifier, alt-text auditor, and favicon/OG checklist.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-assets",
  icons: loadIcons(),
});

server.tool("assets_scan", "List image and SVG assets with byte sizes inside a directory.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const files = walk(root, /\.(svg|png|jpe?g|webp|gif|ico|avif)$/i).map((f) => ({
    file: path.relative(root, f).replace(/\\/g, "/"),
    bytes: statSync(f).size,
  }));
  files.sort((a, b) => b.bytes - a.bytes);
  return jsonResult({ root, count: files.length, totalBytes: files.reduce((s, f) => s + f.bytes, 0), assets: files });
});

server.tool("svg_minify", "Minify an SVG string safely by stripping comments and redundant whitespace.", {
  svg: z.string(),
}, async ({ svg }) => {
  const minified = minifySvg(svg);
  return jsonResult({ originalBytes: svg.length, minifiedBytes: minified.length, savedBytes: svg.length - minified.length, minified });
});

server.tool("alt_text_audit", "Scan HTML/JSX/TSX files for <img> tags missing an alt attribute.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const files = walk(root, /\.(html|jsx|tsx)$/i);
  const report = files.map((f) => ({
    file: path.relative(root, f).replace(/\\/g, "/"),
    missingAltCount: findMissingAlt(readFileSync(f, "utf8")),
  })).filter((r) => r.missingAltCount > 0);
  return jsonResult({ scannedFiles: files.length, filesWithMissingAlt: report.length, report });
});

server.tool("favicon_checklist", "Check whether standard favicon and OG image files exist in public/ or root.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const has = (name: string) => existsSync(path.join(root, name)) || existsSync(path.join(root, "public", name));
  return jsonResult({
    faviconIco: has("favicon.ico"),
    faviconSvg: has("favicon.svg") || has("icon.svg"),
    appleTouchIcon: has("apple-touch-icon.png"),
    ogImage: has("og.png") || has("opengraph-image.png") || has("og-image.png"),
    manifest: has("manifest.json") || has("site.webmanifest"),
  });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
