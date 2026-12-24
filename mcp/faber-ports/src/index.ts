#!/usr/bin/env node
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import net from "node:net";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-ports/icons/logo.svg";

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

export function probePort(port: number, host = "127.0.0.1", timeoutMs = 350): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;
    const finish = (ok: boolean) => { if (!done) { done = true; socket.destroy(); resolve(ok); } };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
    socket.connect(port, host);
  });
}

function findPidLines(port: number): string[] {
  try {
    if (process.platform === "win32") {
      return execSync(`netstat -ano -p TCP`, { encoding: "utf8" })
        .split(/\r?\n/)
        .filter((l) => l.includes(`:${port} `) && l.includes("LISTENING"));
    }
    return execSync(`lsof -nP -iTCP:${port} -sTCP:LISTEN 2>/dev/null || true`, { encoding: "utf8" })
      .split(/\r?\n/)
      .filter(Boolean);
  } catch { return []; }
}

const server = new McpServer({
  name: "faber-ports",
  title: "Faber Ports",
  version: "1.0.0",
  description: "Inspect listening local ports, PIDs, and common dev services, with confirm-first process termination.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-ports",
  icons: loadIcons(),
});

server.tool("port_check", "Check whether a TCP port is currently open/listening on localhost.", {
  port: z.number().int().min(1).max(65535),
  host: z.string().default("127.0.0.1"),
}, async ({ port, host }) => jsonResult({ host, port, listening: await probePort(port, host) }));

server.tool("dev_ports_summary", "Probe common local development ports (web, API, SQL, NoSQL, mail).", {
  host: z.string().default("127.0.0.1"),
}, async ({ host }) => {
  const ports = [
    { port: 80, service: "HTTP / Apache / Nginx" },
    { port: 443, service: "HTTPS" },
    { port: 1025, service: "Mailpit / MailHog SMTP" },
    { port: 3000, service: "Node / Next.js / Dev Server" },
    { port: 3306, service: "MySQL / MariaDB" },
    { port: 4200, service: "Angular" },
    { port: 5173, service: "Vite" },
    { port: 5432, service: "PostgreSQL" },
    { port: 6379, service: "Redis / Valkey" },
    { port: 8000, service: "Django / Laravel / FastAPI" },
    { port: 8025, service: "Mailpit / MailHog Web UI" },
    { port: 8080, service: "Alt Web / Spring Boot" },
    { port: 27017, service: "MongoDB" },
  ];
  const results = await Promise.all(ports.map(async (p) => ({ ...p, listening: await probePort(p.port, host) })));
  return jsonResult({ host, activeCount: results.filter((r) => r.listening).length, ports: results });
});

server.tool("port_owner", "Inspect which OS process / PID is listening on a specific port.", {
  port: z.number().int().min(1).max(65535),
}, async ({ port }) => jsonResult({ port, platform: process.platform, matches: findPidLines(port) }));

server.tool("process_kill", "RISKY: Terminate a local process by PID. Ask the user to confirm first, then pass confirm: true.", {
  pid: z.number().int().min(1),
  confirm: z.boolean().default(false),
}, async ({ pid, confirm }) => {
  if (!confirm) {
    return jsonResult({ confirmationRequired: true, risk: `Terminates OS process PID ${pid}.`, message: "Ask the user to confirm before retrying process_kill with confirm: true." });
  }
  process.kill(pid, "SIGTERM");
  return jsonResult({ killed: true, pid });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
