#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-deploy/icons/logo.svg";

export interface DeployRecommendation {
  kind: "frontend-framework" | "static-web" | "server-js" | "server-docker" | "unknown";
  platform: "vercel" | "netlify" | "render" | "custom";
  needsDocker: boolean;
  requiredCli: string | null;
  reason: string;
}

export function classifyDeployTarget(files: string[], pkgJsonText = ""): DeployRecommendation {
  const has = (name: string) => files.includes(name);
  if (has("next.config.js") || has("next.config.mjs") || has("next.config.ts") || has("vite.config.ts") || has("vite.config.js") || has("astro.config.mjs") || has("nuxt.config.ts") || has("svelte.config.js")) {
    return { kind: "frontend-framework", platform: "vercel", needsDocker: false, requiredCli: "vercel", reason: "Frontend web framework detected — recommended free deploy: Vercel via Vercel CLI." };
  }
  if (has("composer.json") || has("artisan") || has("manage.py") || has("requirements.txt") || has("Cargo.toml") || has("pom.xml") || has("build.gradle") || has("index.php") || files.some((f) => f.endsWith(".csproj"))) {
    return { kind: "server-docker", platform: "render", needsDocker: true, requiredCli: "render", reason: "Non-JS backend/vanilla server detected — recommended free deploy: Render with a Dockerfile via Render CLI." };
  }
  if (has("package.json") && /"express"|"fastify"|"@nestjs\/core"|"koa"|"hono"/i.test(pkgJsonText)) {
    return { kind: "server-js", platform: "render", needsDocker: false, requiredCli: "render", reason: "JavaScript/TypeScript server framework detected — recommended free deploy: Render directly (NO Docker needed) via Render CLI." };
  }
  if (has("index.html")) {
    return { kind: "static-web", platform: "netlify", needsDocker: false, requiredCli: "netlify", reason: "Basic static HTML/CSS/JS site detected — recommended free deploy: Netlify via Netlify CLI." };
  }
  return { kind: "unknown", platform: "custom", needsDocker: false, requiredCli: null, reason: "Stack unclear — ask the user to choose their preferred deployment target." };
}

function checkCli(bin: string): boolean {
  try {
    execFileSync(process.platform === "win32" ? "where" : "which", [bin], { stdio: "ignore", timeout: 4000 });
    return true;
  } catch { return false; }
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
  name: "faber-deploy",
  title: "Faber Deploy",
  version: "1.0.0",
  description: "Free-tier deployment assistant (Vercel for frameworks, Netlify for static HTML/CSS/JS, Render for servers — Docker for non-JS backends). Always asks the user first.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-deploy",
  icons: loadIcons(),
});

server.tool("deploy_detect_stack", "Detect project stack and recommend Vercel (framework), Netlify (static HTML/CSS/JS), or Render (server; Docker only for non-JS backends).", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const { readdirSync } = await import("node:fs");
  const files = existsSync(root) ? readdirSync(root) : [];
  const pkgText = files.includes("package.json") ? readFileSync(path.join(root, "package.json"), "utf8") : "";
  const rec = classifyDeployTarget(files, pkgText);
  return jsonResult({
    root,
    askUserFirst: "Ask the user if they want to use Free Deployment (Vercel / Netlify / Render) or configure their own custom deployment before generating files.",
    recommendation: rec,
  });
});

server.tool("deploy_check_clis", "Check whether Vercel CLI, Netlify CLI, Render CLI, and Docker CLI are installed locally.", {}, async () => jsonResult({
  vercel: checkCli("vercel"),
  netlify: checkCli("netlify"),
  render: checkCli("render"),
  docker: checkCli("docker"),
}));

server.tool("deploy_generate_config", "Generate deployment config (vercel.json, netlify.toml, render.yaml, and/or Dockerfile for non-JS servers). ONLY call after the user confirms wanting Free Deployment (userConfirmed: true).", {
  dir: z.string().default("."),
  target: z.enum(["vercel", "netlify", "render-js", "render-docker"]),
  serviceName: z.string().default("faber-app"),
  startCommand: z.string().default("npm start"),
  dockerfileContent: z.string().optional(),
  userConfirmed: z.boolean().default(false).describe("Must be true after the user confirms using Vercel / Netlify / Render Free Deployment"),
}, async ({ dir, target, serviceName, startCommand, dockerfileContent, userConfirmed }) => {
  if (!userConfirmed) {
    return jsonResult({
      confirmationRequired: true,
      message: "Ask the user FIRST: 'Do you want to use Free Deployment (Vercel / Netlify / Render), or configure your own deployment provider?' Retry with userConfirmed: true after approval.",
    });
  }
  const root = path.resolve(dir);
  const written: string[] = [];
  if (target === "vercel") {
    const fp = path.join(root, "vercel.json");
    writeFileSync(fp, JSON.stringify({ cleanUrls: true }, null, 2) + "\n", "utf8");
    written.push(fp);
  } else if (target === "netlify") {
    const fp = path.join(root, "netlify.toml");
    writeFileSync(fp, `[build]\n  publish = "."\n`, "utf8");
    written.push(fp);
  } else if (target === "render-js") {
    const fp = path.join(root, "render.yaml");
    writeFileSync(fp, `services:\n  - type: web\n    name: ${serviceName}\n    runtime: node\n    plan: free\n    buildCommand: npm install\n    startCommand: ${startCommand}\n`, "utf8");
    written.push(fp);
  } else if (target === "render-docker") {
    const ry = path.join(root, "render.yaml");
    writeFileSync(ry, `services:\n  - type: web\n    name: ${serviceName}\n    runtime: docker\n    plan: free\n`, "utf8");
    written.push(ry);
    const df = path.join(root, "Dockerfile");
    if (!existsSync(df) || dockerfileContent) {
      writeFileSync(df, dockerfileContent || `FROM php:8.3-cli\nWORKDIR /app\nCOPY . .\nEXPOSE 8000\nCMD ["php", "-S", "0.0.0.0:8000"]\n`, "utf8");
      written.push(df);
    }
  }
  return jsonResult({ target, written });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
