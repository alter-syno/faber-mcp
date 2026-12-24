#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-documentation/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next", "vendor", "__pycache__", "coverage"]);
const PLAN_FILE = "documentation_plan.md";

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

function walkSummary(dir: string, root: string, maxDepth = 3, depth = 0, out: string[] = []): string[] {
  if (depth > maxDepth || !existsSync(dir) || out.length >= 120) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    const rel = path.relative(root, full).replace(/\\/g, "/");
    if (e.isDirectory()) {
      out.push(`${rel}/`);
      walkSummary(full, root, maxDepth, depth + 1, out);
    } else {
      out.push(rel);
    }
    if (out.length >= 120) break;
  }
  return out;
}

export function scanProjectSummary(dir: string) {
  const root = path.resolve(dir);
  const has = (p: string) => existsSync(path.join(root, p));
  let pkgInfo: { name?: string; version?: string; description?: string; scripts?: string[]; license?: string } | null = null;
  if (has("package.json")) {
    try {
      const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")) as Record<string, unknown>;
      pkgInfo = {
        name: typeof pkg.name === "string" ? pkg.name : undefined,
        version: typeof pkg.version === "string" ? pkg.version : undefined,
        description: typeof pkg.description === "string" ? pkg.description : undefined,
        scripts: pkg.scripts && typeof pkg.scripts === "object" ? Object.keys(pkg.scripts as Record<string, unknown>) : [],
        license: typeof pkg.license === "string" ? pkg.license : undefined,
      };
    } catch { pkgInfo = null; }
  }
  return {
    root,
    hasReadme: has("README.md"),
    hasLicense: has("LICENSE"),
    hasChangelog: has("CHANGELOG.md"),
    hasContributing: has("CONTRIBUTING.md"),
    hasEnvExample: has(".env.example"),
    hasDocker: has("Dockerfile") || has("docker-compose.yml") || has("compose.yml"),
    hasGitHubWorkflows: has(".github/workflows"),
    hasIcons: has("icons") || has("public"),
    hasPlanFile: has(PLAN_FILE),
    packageInfo: pkgInfo,
    structure: walkSummary(root, root),
  };
}

export function buildPlanMarkdown(opts: {
  title: string;
  targetFile: string;
  summary: string;
  sections: string[];
  credits: string;
}): string {
  return [
    `# Documentation Plan — ${opts.title}`,
    "",
    `> **Target file:** \`${opts.targetFile}\``,
    "> **Status:** Awaiting user approval (will be deleted automatically after applying).",
    "",
    "## Scope Summary",
    opts.summary,
    "",
    "## Planned Sections",
    ...opts.sections.map((s, i) => `${i + 1}. ${s}`),
    "",
    "## Credits & Attribution",
    opts.credits || "Include repository author, license, and key open-source tools used.",
    "",
    "## Quality & Anti-Slop Checklist",
    "- Real project commands, scripts, and paths verified from the repo scan",
    "- Clean, cohesive icon/logo header matching the project design",
    "- Concise tables instead of fluffy paragraphs (token-friendly)",
    "- Zero placeholder copy (`lorem ipsum`, fake URLs, generic filler)",
    "",
  ].join("\n");
}

const server = new McpServer({
  name: "faber-documentation",
  title: "Faber Documentation",
  version: "1.0.0",
  description: "Token-optimized, anti-slop documentation generator with approval-gated documentation_plan.md that auto-deletes after applying.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-documentation",
  icons: loadIcons(),
});

server.tool(
  "doc_scan_project",
  "Scan a project's structure, package.json metadata, scripts, icons, and existing docs into a compact token-friendly summary.",
  { dir: z.string().default(".") },
  async ({ dir }) => jsonResult(scanProjectSummary(dir)),
);

server.tool(
  "doc_create_plan",
  "Create a structured documentation_plan.md in the project root and wait for user approval before editing README.md or docs.",
  {
    dir: z.string().default("."),
    title: z.string(),
    targetFile: z.string().default("README.md"),
    summary: z.string(),
    sections: z.array(z.string()).min(1).default([
      "Header with logo/icon & concise value proposition",
      "Features & architecture overview",
      "Installation & quick-start commands",
      "Usage guide & configuration table",
      "Project structure tree",
      "Contributing, credits & license",
    ]),
    credits: z.string().default(""),
  },
  async ({ dir, title, targetFile, summary, sections, credits }) => {
    const root = path.resolve(dir);
    const planPath = path.join(root, PLAN_FILE);
    const md = buildPlanMarkdown({ title, targetFile, summary, sections, credits });
    writeFileSync(planPath, md, "utf8");
    return jsonResult({
      created: true,
      planFile: planPath,
      nextStep: "Present documentation_plan.md to the user and wait for explicit approval before calling doc_apply_plan with approved: true.",
    });
  },
);

server.tool(
  "doc_apply_plan",
  "Write/update README.md (or target doc file) AFTER user approval and automatically delete documentation_plan.md.",
  {
    dir: z.string().default("."),
    targetFile: z.string().default("README.md"),
    content: z.string().describe("Final anti-slop, token-friendly Markdown documentation content"),
    approved: z.boolean().default(false).describe("Must be true after explicit user approval of documentation_plan.md"),
    deletePlan: z.boolean().default(true).describe("Delete documentation_plan.md after applying"),
  },
  async ({ dir, targetFile, content, approved, deletePlan }) => {
    if (!approved) {
      return jsonResult({
        approvalRequired: true,
        message: "Do NOT write documentation before the user approves documentation_plan.md. Ask first, then retry with approved: true.",
      });
    }
    const root = path.resolve(dir);
    const targetPath = path.resolve(root, targetFile);
    const rel = path.relative(root, targetPath);
    if (rel.startsWith("..") || path.isAbsolute(rel)) {
      return jsonResult({ error: `Target path escapes project root: ${targetFile}` });
    }
    mkdirSync(path.dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, content.trimEnd() + "\n", "utf8");

    const planPath = path.join(root, PLAN_FILE);
    let planDeleted = false;
    if (deletePlan && existsSync(planPath)) {
      unlinkSync(planPath);
      planDeleted = true;
    }
    return jsonResult({ written: true, file: targetPath, bytes: Buffer.byteLength(content, "utf8"), planDeleted });
  },
);

server.tool(
  "doc_delete_plan",
  "Delete documentation_plan.md cleanly if the user cancels or requests a fresh plan.",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const planPath = path.join(path.resolve(dir), PLAN_FILE);
    if (!existsSync(planPath)) return jsonResult({ deleted: false, reason: "documentation_plan.md not found" });
    unlinkSync(planPath);
    return jsonResult({ deleted: true, file: planPath });
  },
);

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
