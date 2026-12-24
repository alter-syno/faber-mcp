#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-utility/icons/logo.svg";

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

export function auditSeoHtml(html: string): { hasTitle: boolean; hasDescription: boolean; hasOgTitle: boolean; hasCanonical: boolean } {
  return {
    hasTitle: /<title>[^<]+<\/title>/i.test(html),
    hasDescription: /<meta[^>]+name=["']description["'][^>]*>/i.test(html),
    hasOgTitle: /<meta[^>]+property=["']og:title["'][^>]*>/i.test(html),
    hasCanonical: /<link[^>]+rel=["']canonical["'][^>]*>/i.test(html),
  };
}

const server = new McpServer({
  name: "faber-utility",
  title: "Faber Utility",
  version: "1.0.0",
  description: "Developer utility MCP server unifying Git/GitHub readiness, CI/CD workflow auditing, and SEO checks.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-utility",
  icons: loadIcons(),
});

server.tool(
  "git_audit_repo",
  "Audit a repository against the git-astra checklist (.git, README, LICENSE, .gitignore, AGENTS.md, CHANGELOG, CONTRIBUTING, SECURITY, .github).",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const root = path.resolve(dir);
    const has = (p: string) => existsSync(path.join(root, p));
    const checks = {
      git: has(".git"),
      readme: has("README.md"),
      license: has("LICENSE"),
      gitignore: has(".gitignore"),
      agentsMd: has("AGENTS.md"),
      changelog: has("CHANGELOG.md"),
      contributing: has("CONTRIBUTING.md"),
      security: has("SECURITY.md"),
      codeOfConduct: has("CODE_OF_CONDUCT.md"),
      githubDir: has(".github"),
    };
    const missing = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
    return jsonResult({ dir: root, checks, missing });
  },
);

server.tool(
  "cicd_list_workflows",
  "List GitHub Actions workflows and CiCd/ folder files in a repository.",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const root = path.resolve(dir);
    const wfDir = path.join(root, ".github", "workflows");
    const cicdDir = path.join(root, "CiCd");
    const workflows = existsSync(wfDir) ? readdirSync(wfDir) : [];
    const cicdFiles = existsSync(cicdDir) ? readdirSync(cicdDir) : [];
    return jsonResult({ dir: root, workflows, cicdFiles, hasCiCdFolder: existsSync(cicdDir) });
  },
);

server.tool(
  "seo_audit_project",
  "Check HTML files and public/ directory for core SEO elements (title, meta description, og:title, canonical, robots.txt, sitemap.xml).",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const root = path.resolve(dir);
    const hasRobots = existsSync(path.join(root, "public", "robots.txt")) || existsSync(path.join(root, "robots.txt"));
    const hasSitemap = existsSync(path.join(root, "public", "sitemap.xml")) || existsSync(path.join(root, "sitemap.xml"));
    const indexHtml = path.join(root, "index.html");
    const htmlAudit = existsSync(indexHtml) ? auditSeoHtml(readFileSync(indexHtml, "utf8")) : null;
    return jsonResult({ dir: root, hasRobots, hasSitemap, indexHtmlAudit: htmlAudit });
  },
);

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
