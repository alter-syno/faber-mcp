#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-run-dev/icons/logo.svg";

export interface DetectedService {
  dir: string;
  stack: string;
  command: string;
}

export function detectServiceInDir(absDir: string, relLabel: string): DetectedService | null {
  const has = (f: string) => existsSync(path.join(absDir, f));
  if (has("package.json")) {
    try {
      const pkg = JSON.parse(readFileSync(path.join(absDir, "package.json"), "utf8")) as { scripts?: Record<string, string>; dependencies?: Record<string, string> };
      const runner = has("bun.lock") || has("bun.lockb") ? "bun run" : "npm run";
      if (pkg.scripts?.dev) return { dir: relLabel, stack: "Node/JS Dev Server", command: `${runner} dev` };
      if (pkg.scripts?.start) return { dir: relLabel, stack: "Node/JS Server", command: `${runner} start` };
    } catch {}
  }
  if (has("manage.py")) return { dir: relLabel, stack: "Django (Python)", command: "python manage.py runserver" };
  if (has("artisan")) return { dir: relLabel, stack: "Laravel (PHP)", command: "php artisan serve" };
  if (has("Cargo.toml")) return { dir: relLabel, stack: "Rust (Cargo)", command: "cargo run" };
  if (has("pom.xml")) return { dir: relLabel, stack: "Spring Boot (Maven)", command: "./mvnw spring-boot:run" };
  if (has("build.gradle") || has("build.gradle.kts")) return { dir: relLabel, stack: "Spring Boot (Gradle)", command: "./gradlew bootRun" };
  if (existsSync(absDir) && readdirSync(absDir).some((f) => f.endsWith(".csproj"))) {
    return { dir: relLabel, stack: "ASP.NET Core (C#)", command: "dotnet watch run" };
  }
  if (has("index.php")) return { dir: relLabel, stack: "Vanilla PHP", command: "php -S 127.0.0.1:8000" };
  if (has("index.html")) return { dir: relLabel, stack: "Static HTML/CSS/JS", command: "npx serve ." };
  return null;
}

export function buildRunScript(services: DetectedService[], platform: "ps1" | "sh"): string {
  if (platform === "ps1") {
    const lines = [
      "$ErrorActionPreference = 'Stop'",
      "$root = Split-Path -Parent $MyInvocation.MyCommand.Path",
      "",
    ];
    for (const svc of services) {
      const target = svc.dir === "." ? "$root" : `Join-Path $root '${svc.dir}'`;
      lines.push(`Write-Host "Starting ${svc.stack} (${svc.dir})..." -ForegroundColor Cyan`);
      if (services.length > 1) {
        lines.push(`Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$((${target}))'; ${svc.command}"`);
      } else {
        lines.push(`Set-Location (${target})`);
        lines.push(svc.command);
      }
      lines.push("");
    }
    return lines.join("\n").trimEnd() + "\n";
  }
  const lines = ["#!/usr/bin/env bash", "set -euo pipefail", 'ROOT="$(cd "$(dirname "$0")" && pwd)"', ""];
  for (const svc of services) {
    const cd = svc.dir === "." ? '"$ROOT"' : `"$ROOT/${svc.dir}"`;
    lines.push(`echo "Starting ${svc.stack} (${svc.dir})..."`);
    if (services.length > 1) {
      lines.push(`(cd ${cd} && ${svc.command}) &`);
    } else {
      lines.push(`cd ${cd}`);
      lines.push(svc.command);
    }
    lines.push("");
  }
  if (services.length > 1) lines.push("wait");
  return lines.join("\n").trimEnd() + "\n";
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
  name: "faber-run-dev",
  title: "Faber Run Dev",
  version: "1.0.0",
  description: "Detects frontend and backend stacks and generates clean run-dev.ps1 / run-dev.sh scripts.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-run-dev",
  icons: loadIcons(),
});

server.tool("run_dev_detect", "Detect runnable frontend & backend services in the project root and common subfolders.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const candidates = [".", "frontend", "client", "web", "app", "backend", "server", "api"];
  const services: DetectedService[] = [];
  for (const rel of candidates) {
    const abs = path.resolve(root, rel);
    if (!existsSync(abs)) continue;
    const hit = detectServiceInDir(abs, rel);
    if (hit) services.push(hit);
  }
  return jsonResult({ root, count: services.length, services });
});

server.tool("run_dev_generate_script", "Generate a run-dev.ps1 and/or run-dev.sh file based on detected/provided services. Ask the user before setting confirm: true.", {
  dir: z.string().default("."),
  fileName: z.string().default("run-dev"),
  platform: z.enum(["ps1", "sh", "both"]).default("both"),
  services: z.array(z.object({ dir: z.string(), stack: z.string(), command: z.string() })).min(1),
  confirm: z.boolean().default(false),
}, async ({ dir, fileName, platform, services, confirm }) => {
  const root = path.resolve(dir);
  const platforms: Array<"ps1" | "sh"> = platform === "both" ? ["ps1", "sh"] : [platform];
  const previews = platforms.map((p) => ({ file: `${fileName}.${p}`, content: buildRunScript(services, p) }));
  if (!confirm) {
    return jsonResult({
      confirmationRequired: true,
      risk: `Writes ${previews.map((x) => x.file).join(" and ")} in '${root}'.`,
      message: "Show the preview to the user and retry run_dev_generate_script with confirm: true after approval.",
      previews,
    });
  }
  const written: string[] = [];
  for (const item of previews) {
    const target = path.join(root, item.file);
    writeFileSync(target, item.content, "utf8");
    written.push(target);
  }
  return jsonResult({ written });
});

server.tool("run_dev_list_scripts", "List existing run-dev / start scripts in the project root.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const files = existsSync(root) ? readdirSync(root).filter((f) => /^(run|start).*\.(ps1|sh|bat|cmd)$/i.test(f)) : [];
  return jsonResult({ root, scripts: files });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
