#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-mvc/icons/logo.svg";
const MVC_LAYERS = ["Models", "Views", "Controllers", "Routes", "Services", "Middleware", "Config", "Utils"];

export function isPascalCase(name: string): boolean {
  const base = path.parse(name).name;
  return /^[A-Z][a-zA-Z0-9]*$/.test(base);
}

export function toPascalCase(name: string): string {
  const parsed = path.parse(name);
  const pascal = parsed.name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");
  return pascal + parsed.ext;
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
  name: "faber-mvc",
  title: "Faber MVC",
  version: "1.0.0",
  description: "Audit, plan, and scaffold clean PascalCase MVC architecture (Models, Views, Controllers, Routes, Services, Middleware, Config, Utils).",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-mvc",
  icons: loadIcons(),
});

server.tool("mvc_audit", "Inspect a directory for PascalCase MVC layers and flag non-PascalCase folder or file names.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  if (!existsSync(root)) return jsonResult({ error: `Directory not found: ${dir}` });
  const entries = readdirSync(root, { withFileTypes: true }).filter((e) => !e.name.startsWith(".") && e.name !== "node_modules");
  const existingLayers = MVC_LAYERS.filter((l) => existsSync(path.join(root, l)));
  const missingLayers = MVC_LAYERS.filter((l) => !existsSync(path.join(root, l)));
  const namingIssues = entries
    .filter((e) => !isPascalCase(e.name))
    .map((e) => ({ current: e.name, kind: e.isDirectory() ? "folder" : "file", suggested: toPascalCase(e.name) }));
  return jsonResult({ root, existingLayers, missingLayers, namingIssues });
});

server.tool("mvc_plan_refactor", "Generate a safe PascalCase MVC refactor plan for an existing server without modifying files.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const missing = MVC_LAYERS.filter((l) => !existsSync(path.join(root, l)));
  return jsonResult({
    root,
    plannedFolders: missing,
    namingRule: "All MVC folders and source files use PascalCase (e.g. Controllers/UserController.ts, Models/UserModel.ts, Services/UserService.ts, Routes/UserRoutes.ts).",
    nextStep: "Present this plan to the user and ask for confirmation before running mvc_scaffold with confirm: true or moving existing files.",
  });
});

server.tool("mvc_scaffold", "RISKY: Create missing PascalCase MVC folders inside a server directory. Ask the user to confirm first, then pass confirm: true.", {
  dir: z.string().default("."),
  layers: z.array(z.string()).default(MVC_LAYERS),
  confirm: z.boolean().default(false),
}, async ({ dir, layers, confirm }) => {
  if (!confirm) {
    return jsonResult({
      confirmationRequired: true,
      risk: `Creates PascalCase MVC directories [${layers.join(", ")}] under '${dir}'.`,
      message: "Ask the user to confirm before retrying mvc_scaffold with confirm: true.",
    });
  }
  const root = path.resolve(dir);
  const created: string[] = [];
  for (const layer of layers) {
    const pascal = toPascalCase(layer);
    const full = path.join(root, pascal);
    if (!existsSync(full)) {
      mkdirSync(full, { recursive: true });
      created.push(pascal);
    }
  }
  return jsonResult({ root, created });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
