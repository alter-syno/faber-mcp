#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-wind/icons/logo.svg";

export function analyzeCssForTailwind(css: string): {
  convertibleHints: string[];
  keepInCss: string[];
} {
  const convertibleHints: string[] = [];
  const keepInCss: string[] = [];

  if (/display\s*:\s*flex/i.test(css)) convertibleHints.push("display: flex -> flex");
  if (/display\s*:\s*grid/i.test(css)) convertibleHints.push("display: grid -> grid");
  if (/text-align\s*:\s*center/i.test(css)) convertibleHints.push("text-align: center -> text-center");
  if (/font-weight\s*:\s*(?:700|bold)/i.test(css)) convertibleHints.push("font-weight: bold -> font-bold");
  if (/border-radius\s*:/i.test(css)) convertibleHints.push("border-radius -> rounded-*");
  if (/padding\s*:/i.test(css)) convertibleHints.push("padding -> p-* / px-* / py-*");
  if (/margin\s*:/i.test(css)) convertibleHints.push("margin -> m-* / mx-auto");

  if (/@keyframes\b/i.test(css)) keepInCss.push("@keyframes animations (keep in custom CSS)");
  if (/animation\s*:/i.test(css)) keepInCss.push("Complex animation rules (keep in custom CSS)");
  if (/::(?:before|after)/i.test(css)) keepInCss.push("Complex pseudo-elements (::before / ::after)");
  if (/@media\s*\([^)]*(?:orientation|prefers-|min-aspect-ratio)/i.test(css)) keepInCss.push("Complex @media queries (orientation/prefers-*/aspect)");
  return { convertibleHints, keepInCss };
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
  name: "faber-wind",
  title: "Faber Wind",
  version: "1.0.0",
  description: "Tailwind CSS helper: asks before adding https://cdn.tailwindcss.com (never jsdelivr) on non-framework projects, and analyzes CSS files while preserving complex animations & responsive rules.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-wind",
  icons: loadIcons(),
});

server.tool("wind_detect_project", "Detect whether a project uses a frontend framework or plain HTML/PHP, plus list root CSS files.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const has = (f: string) => existsSync(path.join(root, f));
  const isFramework = has("next.config.js") || has("next.config.mjs") || has("next.config.ts") || has("vite.config.ts") || has("vite.config.js") || has("astro.config.mjs") || has("nuxt.config.ts") || has("svelte.config.js");
  const cssFiles = existsSync(root) ? readdirSync(root).filter((f) => /\.css$/i.test(f)) : [];
  return jsonResult({
    root,
    isFramework,
    cssFiles,
    recommendation: isFramework
      ? "Framework detected — install Tailwind via official CLI/package rather than CDN."
      : "Non-framework project detected — ask the user if they want to use https://cdn.tailwindcss.com (NOT jsdelivr).",
  });
});

server.tool("wind_generate_cdn_snippet", "Generate the official https://cdn.tailwindcss.com script tag (never jsdelivr). Ask the user first and pass userConfirmed: true.", {
  userConfirmed: z.boolean().default(false).describe("Must be true after the user confirms using cdn.tailwindcss.com"),
}, async ({ userConfirmed }) => {
  if (!userConfirmed) {
    return jsonResult({
      confirmationRequired: true,
      message: "Ask the user first: 'Do you want to use https://cdn.tailwindcss.com for this non-framework project?' Retry with userConfirmed: true after approval.",
    });
  }
  return jsonResult({
    cdnUrl: "https://cdn.tailwindcss.com",
    snippet: `<script src="https://cdn.tailwindcss.com"></script>\n<script>\n  tailwind.config = {\n    theme: {\n      extend: {}\n    }\n  }\n</script>`,
  });
});

server.tool("wind_analyze_css", "Analyze a CSS file to show rules convertible to Tailwind vs complex animations/media queries to preserve in CSS.", {
  file: z.string(),
}, async ({ file }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `CSS file not found: ${file}` });
  return jsonResult({ file, ...analyzeCssForTailwind(readFileSync(target, "utf8")) });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
