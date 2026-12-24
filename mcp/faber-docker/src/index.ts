#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-docker/icons/logo.svg";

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

function runDocker(args: string[]): { ok: boolean; output: string } {
  try {
    const out = execFileSync("docker", args, { encoding: "utf8", timeout: 10000 });
    return { ok: true, output: out.trim() };
  } catch (err) {
    return { ok: false, output: err instanceof Error ? err.message : String(err) };
  }
}

export function findComposeFiles(dir: string): string[] {
  const candidates = ["compose.yml", "compose.yaml", "docker-compose.yml", "docker-compose.yaml"];
  return candidates.filter((f) => existsSync(path.join(dir, f)));
}

const server = new McpServer({
  name: "faber-docker",
  title: "Faber Docker",
  version: "1.0.0",
  description: "Docker & Compose companion MCP server — containers, images, capped logs, and confirm-first restart/prune.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-docker",
  icons: loadIcons(),
});

server.tool("docker_detect", "Check if Docker CLI/daemon is installed and list compose files in the project.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const ver = runDocker(["version", "--format", "{{.Server.Version}}"]);
  return jsonResult({ available: ver.ok, serverVersion: ver.ok ? ver.output : null, error: ver.ok ? null : ver.output, composeFiles: findComposeFiles(path.resolve(dir)) });
});

server.tool("docker_ps", "List Docker containers cleanly.", {
  all: z.boolean().default(false),
}, async ({ all }) => {
  const args = ["ps", "--format", "{{.ID}}|{{.Names}}|{{.Image}}|{{.Status}}|{{.Ports}}"];
  if (all) args.push("-a");
  const res = runDocker(args);
  if (!res.ok) return jsonResult({ error: res.output });
  const containers = res.output ? res.output.split(/\r?\n/).map((line) => {
    const [id, name, image, status, ports] = line.split("|");
    return { id, name, image, status, ports };
  }) : [];
  return jsonResult({ count: containers.length, containers });
});

server.tool("docker_images", "List local Docker images.", {}, async () => {
  const res = runDocker(["images", "--format", "{{.Repository}}:{{.Tag}}|{{.ID}}|{{.Size}}"]);
  return jsonResult(res.ok ? { images: res.output ? res.output.split(/\r?\n/) : [] } : { error: res.output });
});

server.tool("docker_logs", "Tail the last N lines of a Docker container's logs (capped for agent context safety).", {
  container: z.string(),
  tail: z.number().int().min(1).max(300).default(50),
}, async ({ container, tail }) => {
  const res = runDocker(["logs", "--tail", String(tail), container]);
  return jsonResult(res.ok ? { container, tail, logs: res.output } : { error: res.output });
});

server.tool("docker_restart", "RISKY: Restart a Docker container. Ask the user to confirm first, then pass confirm: true.", {
  container: z.string(),
  confirm: z.boolean().default(false),
}, async ({ container, confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Restarts container '${container}'.`, message: "Ask the user to confirm before retrying docker_restart with confirm: true." });
  return jsonResult(runDocker(["restart", container]));
});

server.tool("docker_prune", "RISKY: Remove unused dangling Docker images. Ask the user to confirm first, then pass confirm: true.", {
  confirm: z.boolean().default(false),
}, async ({ confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: "Prunes dangling Docker images from disk.", message: "Ask the user to confirm before retrying docker_prune with confirm: true." });
  return jsonResult(runDocker(["image", "prune", "-f"]));
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
