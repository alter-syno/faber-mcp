#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-qa-design/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "coverage"]);

export interface QaFinding {
  file: string;
  line: number;
  category: string;
  severity: "error" | "warn" | "info";
  message: string;
}

const EMOJI_RX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

export function auditUiContent(file: string, text: string): QaFinding[] {
  const findings: QaFinding[] = [];
  const lines = text.split(/\r?\n/);
  const isMarkup = /\.(html|jsx|tsx|vue|svelte)$/i.test(file);
  const isCss = /\.(css|scss|sass|less)$/i.test(file);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ln = i + 1;

    if (isMarkup && EMOJI_RX.test(line) && !line.trim().startsWith("//") && !line.trim().startsWith("/*")) {
      findings.push({ file, line: ln, category: "icons-no-emoji", severity: "warn", message: "Emoji detected in UI markup. Replace with crisp SVG/Lucide icon component." });
    }
    if (/transition\s*:\s*all\b|transition-all\b/i.test(line)) {
      findings.push({ file, line: ln, category: "animation", severity: "warn", message: "Avoid `transition: all` / `transition-all`; animate specific properties (transform, opacity, color) to prevent jank." });
    }
    if (/z-\[\d{3,}\]|z-index\s*:\s*[1-9]\d{3,}/i.test(line)) {
      findings.push({ file, line: ln, category: "overlap-zindex", severity: "warn", message: "Extreme z-index detected; may cause unintended overlapping over modals/dropdowns." });
    }
    if (/-(?:m|mt|mb|ml|mr|mx|my)-(?:[89]|\d{2,})\b|margin(?:-(?:top|right|bottom|left))?\s*:\s*-\d{2,}px/i.test(line)) {
      findings.push({ file, line: ln, category: "spacing-overlap", severity: "warn", message: "Large negative margin may clip or overlap neighboring elements." });
    }
    if (/(?:^|[\s"'])w-\[(?:[6-9]\d{2}|\d{4,})px\]|width\s*:\s*(?:[6-9]\d{2}|\d{4,})px/i.test(line)) {
      findings.push({ file, line: ln, category: "responsiveness", severity: "error", message: "Large fixed pixel width risks horizontal overflow on mobile. Prefer max-w-* / fluid percentages." });
    }
    if (isMarkup && /<(?:input|textarea)\b/i.test(line) && !/type=["'](?:checkbox|radio|hidden|submit|button|range)["']/i.test(line) && !/placeholder=/i.test(line)) {
      findings.push({ file, line: ln, category: "placeholders", severity: "warn", message: "Form input/textarea missing an informative placeholder." });
    }
    if (isMarkup && /<img\b/i.test(line) && !/\balt\s*=/i.test(line)) {
      findings.push({ file, line: ln, category: "accessibility", severity: "error", message: "<img> missing alt attribute." });
    }
    if (isCss && /@keyframes\b/i.test(line) && !/prefers-reduced-motion/i.test(text)) {
      findings.push({ file, line: ln, category: "animation", severity: "info", message: "Animations found without `prefers-reduced-motion` fallback." });
    }
  }

  if (isMarkup) {
    const hasResponsive = /@(?:media|container)\b|\b(?:sm|md|lg|xl|2xl):/.test(text);
    const hasHeading = /<h[1-6]\b/i.test(text);
    const hasTooltipOrInfo = /title=|aria-label=|tooltip|popover|Info\b|HelpCircle/i.test(text);
    const hasLoadingOrEmpty = /loading|skeleton|spinner|isLoading|empty|no results|no data|error/i.test(text);
    const hasDivider = /<hr\b|border-[tb]|divide-[xy]/i.test(text);
    if (lines.length > 40 && !hasResponsive) {
      findings.push({ file, line: 1, category: "responsiveness", severity: "info", message: "No responsive breakpoints (`sm:`, `md:`, `lg:` or `@media`) detected in component." });
    }
    if (lines.length > 60 && !hasHeading) {
      findings.push({ file, line: 1, category: "headings", severity: "info", message: "No semantic heading (`<h1>`–`<h6>`) detected in large markup file." });
    }
    if (lines.length > 60 && !hasTooltipOrInfo) {
      findings.push({ file, line: 1, category: "help-tooltips", severity: "info", message: "No info button ('i'), tooltip, or aria-label help hint detected in complex view." });
    }
    if (lines.length > 80 && !hasLoadingOrEmpty) {
      findings.push({ file, line: 1, category: "states", severity: "info", message: "No loading, skeleton, empty, or error state keywords detected." });
    }
    if (lines.length > 100 && !hasDivider) {
      findings.push({ file, line: 1, category: "dividers", severity: "info", message: "No section dividers (`<hr>`, `border-b`, `divide-y`) detected in long view." });
    }
  }

  return findings;
}

function walkUi(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkUi(full, out, depth + 1);
    else if (/\.(html|jsx|tsx|vue|svelte|css|scss|sass|less)$/i.test(e.name)) out.push(full);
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
  name: "faber-qa-design",
  title: "Faber QA Design",
  version: "1.0.0",
  description: "Strict UI/UX Quality Assurance auditor for layout, margins, responsiveness, overlap, animations, non-emoji icons, tooltips/info buttons, placeholders, headings, dividers, and loading states.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-qa-design",
  icons: loadIcons(),
});

server.tool("qa_scan_design", "Scan frontend files for UI/UX QA issues (responsiveness, overlap, spacing, emoji icons, missing placeholders, animations, tooltips, headings, dividers, states). Read-only report.", {
  dir: z.string().default("."),
  maxFindings: z.number().int().min(10).max(500).default(120),
}, async ({ dir, maxFindings }) => {
  const root = path.resolve(dir);
  const files = walkUi(root);
  const findings: QaFinding[] = [];
  for (const f of files) {
    findings.push(...auditUiContent(path.relative(root, f).replace(/\\/g, "/"), readFileSync(f, "utf8")));
  }
  const byCategory: Record<string, number> = {};
  const bySeverity: Record<string, number> = { error: 0, warn: 0, info: 0 };
  for (const f of findings) {
    byCategory[f.category] = (byCategory[f.category] || 0) + 1;
    bySeverity[f.severity] = (bySeverity[f.severity] || 0) + 1;
  }
  return jsonResult({ root, scannedFiles: files.length, totalFindings: findings.length, bySeverity, byCategory, findings: findings.slice(0, maxFindings) });
});

server.tool("qa_audit_file", "Run a strict UI/UX QA audit on a single HTML/JSX/TSX/Vue/Svelte/CSS file.", {
  file: z.string(),
}, async ({ file }) => {
  const target = path.resolve(file);
  if (!existsSync(target)) return jsonResult({ error: `File not found: ${file}` });
  const findings = auditUiContent(file, readFileSync(target, "utf8"));
  return jsonResult({ file, count: findings.length, findings });
});

server.tool("qa_checklist", "Return the strict professional UI/UX QA review checklist covering layout, responsiveness, interactions, icons, help hints, and states.", {}, async () => jsonResult({
  categories: [
    "Layout & Edges: consistent top/bottom/left/right padding, outer margins, corner alignment, no clipping at viewport edges",
    "Responsiveness: mobile (375px), tablet (768px), laptop (1280px), desktop (1440px+); zero horizontal overflow",
    "Overlapping & Layering: sensible z-index scale, no negative-margin collisions, sticky headers don't cover anchored content",
    "Icons & Visuals: crisp SVG/icon-library icons only — ZERO raw emoji as UI icons",
    "Help & Discoverability: informative input placeholders, 'i' info buttons or tooltips on non-obvious controls, clear labels",
    "Hierarchy & Dividers: semantic h1-h6 headings, clear section dividers (border/hr/divide), balanced whitespace",
    "Interactions & States: hover/focus/active states, disabled styles, loading skeletons/spinners, empty states, error boundaries",
    "Animations: animate transform/opacity only (no transition: all), smooth 150-250ms curves, prefers-reduced-motion support",
  ],
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
