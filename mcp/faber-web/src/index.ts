#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-web/icons/logo.svg";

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

export function detectWebStack(dir: string): { stack: string[]; recommendedSkill: string } {
  const has = (p: string) => existsSync(path.join(dir, p));
  const stack: string[] = [];
  if (has("next.config.js") || has("next.config.mjs") || has("next.config.ts")) stack.push("Next.js");
  if (has("manage.py")) stack.push("Django (Python)");
  if (has("Cargo.toml")) stack.push("Rust (Axum/Cargo)");
  if (has("composer.json") && has("artisan")) stack.push("Laravel (PHP)");
  if (has("pom.xml") || has("build.gradle")) stack.push("Spring Boot (Java)");
  if (existsSync(dir) && readdirSync(dir).some((f) => f.endsWith(".csproj") || f.endsWith(".sln"))) stack.push("ASP.NET Core (C#)");
  if (has("package.json")) {
    const pkg = readFileSync(path.join(dir, "package.json"), "utf8");
    if (pkg.includes('"express"')) stack.push("Express");
    if (pkg.includes('"bun"')) stack.push("Bun");
  }
  if (has("index.html") && stack.length === 0) stack.push("Static HTML/JS (Code Basic)");

  let recommendedSkill = "create-web";
  if (stack.includes("Django (Python)")) recommendedSkill = "faber-web";
  else if (stack.includes("Rust (Axum/Cargo)")) recommendedSkill = "astro-web";
  else if (stack.includes("Laravel (PHP)")) recommendedSkill = "velled-web";
  else if (stack.includes("Spring Boot (Java)")) recommendedSkill = "machiato-web";
  else if (stack.includes("ASP.NET Core (C#)")) recommendedSkill = "solace-web";
  else if (stack.includes("Express")) recommendedSkill = "nexus-web";
  else if (stack.includes("Static HTML/JS (Code Basic)")) recommendedSkill = "code-basic";

  return { stack, recommendedSkill };
}

const server = new McpServer({
  name: "faber-web",
  title: "Faber Web",
  version: "1.0.0",
  description: "Unified MCP server for all Faber web stacks — stack detection, matching skill routing, and project hygiene checks.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-web",
  icons: loadIcons(),
});

server.tool(
  "web_detect_stack",
  "Detect the frontend/backend stack in a directory and recommend the matching Faber web builder skill.",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const target = path.resolve(dir);
    return jsonResult({ dir: target, ...detectWebStack(target) });
  },
);

server.tool(
  "web_list_stacks",
  "List all supported Faber web builder stacks and their matching skills.",
  {},
  async () => jsonResult({
    stacks: [
      { skill: "faber-web", stack: "Next.js + Bun + Django (Python) + Supabase + MongoDB" },
      { skill: "astro-web", stack: "Next.js + Bun + Rust (Axum) + Supabase + MongoDB" },
      { skill: "nexus-web", stack: "Next.js + Bun + Express (TypeScript) + Supabase + MongoDB" },
      { skill: "velled-web", stack: "Next.js + Bun + Laravel (PHP) + Supabase + MongoDB" },
      { skill: "solace-web", stack: "Next.js + Bun + ASP.NET Core (C#) + Supabase + MongoDB" },
      { skill: "machiato-web", stack: "Next.js + Bun + Spring Boot (Java) + Supabase + MongoDB" },
      { skill: "code-basic", stack: "HTML5 + Vanilla JS + CSS/Tailwind/Bootstrap + optional PHP + SQL/Mongo" },
      { skill: "create-web", stack: "Custom user-chosen stack with approval plan" },
    ],
  }),
);

server.tool(
  "web_audit_hygiene",
  "Check basic production readiness files in a web project (.env.example, .gitignore, README.md, Dockerfile, tests, CI).",
  { dir: z.string().default(".") },
  async ({ dir }) => {
    const root = path.resolve(dir);
    const has = (p: string) => existsSync(path.join(root, p));
    const checks = {
      envExample: has(".env.example"),
      gitignore: has(".gitignore"),
      readme: has("README.md"),
      dockerfile: has("Dockerfile") || has("docker-compose.yml") || has("compose.yml"),
      githubWorkflows: has(".github/workflows"),
      agentsGuide: has("AGENTS.md"),
    };
    const missing = Object.entries(checks).filter(([, ok]) => !ok).map(([k]) => k);
    return jsonResult({ dir: root, checks, missing });
  },
);

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
