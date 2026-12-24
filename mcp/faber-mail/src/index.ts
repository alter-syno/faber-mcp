#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import net from "node:net";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-mail/icons/logo.svg";
const WEBHOOK_FILE = path.resolve(process.env.FABER_MAIL_DIR || "./mail-data", "webhooks.json");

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

function probePort(port: number, host = "127.0.0.1"): Promise<boolean> {
  return new Promise((resolve) => {
    const s = new net.Socket();
    let done = false;
    const end = (ok: boolean) => { if (!done) { done = true; s.destroy(); resolve(ok); } };
    s.setTimeout(350);
    s.once("connect", () => end(true));
    s.once("timeout", () => end(false));
    s.once("error", () => end(false));
    s.connect(port, host);
  });
}

export function extractOtpAndLinks(text: string): { otps: string[]; links: string[] } {
  const otps = [...new Set([...text.matchAll(/\b(\d{4,8})\b/g)].map((m) => m[1]))];
  const links = [...new Set([...text.matchAll(/https?:\/\/[^\s"'<>]+/gi)].map((m) => m[0]))];
  return { otps, links };
}

const server = new McpServer({
  name: "faber-mail",
  title: "Faber Mail",
  version: "1.0.0",
  description: "Local email (Mailpit/MailHog) and webhook catcher MCP server with OTP/link extraction.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-mail",
  icons: loadIcons(),
});

server.tool("mail_detect_sink", "Detect running local Mailpit / MailHog SMTP and web UI ports.", {}, async () => {
  const [smtp, ui] = await Promise.all([probePort(1025), probePort(8025)]);
  return jsonResult({ smtp1025: smtp, webUi8025: ui, mailpitApiUrl: ui ? "http://127.0.0.1:8025/api/v1/messages" : null });
});

server.tool("mail_list_messages", "Fetch recent captured emails from a local Mailpit instance (port 8025).", {
  limit: z.number().int().min(1).max(50).default(10),
  url: z.string().default("http://127.0.0.1:8025/api/v1/messages"),
}, async ({ limit, url }) => {
  const res = await fetch(`${url}?limit=${limit}`, { signal: AbortSignal.timeout(4000) });
  return jsonResult(await res.json());
});

server.tool("mail_extract_otp_links", "Extract numeric OTP codes and HTTP verification links from an email body.", {
  body: z.string(),
}, async ({ body }) => jsonResult(extractOtpAndLinks(body)));

server.tool("mail_webhook_save", "Store a local webhook payload fixture for inspection/replay testing.", {
  source: z.string(),
  payload: z.record(z.unknown()),
}, async ({ source, payload }) => {
  mkdirSync(path.dirname(WEBHOOK_FILE), { recursive: true });
  const list = existsSync(WEBHOOK_FILE) ? JSON.parse(readFileSync(WEBHOOK_FILE, "utf8")) as unknown[] : [];
  const entry = { id: Date.now(), source, receivedAt: new Date().toISOString(), payload };
  list.push(entry);
  writeFileSync(WEBHOOK_FILE, JSON.stringify(list, null, 2) + "\n", "utf8");
  return jsonResult({ saved: true, id: entry.id, total: list.length });
});

server.tool("mail_webhook_list", "List stored local webhook payloads.", {}, async () => {
  const list = existsSync(WEBHOOK_FILE) ? JSON.parse(readFileSync(WEBHOOK_FILE, "utf8")) : [];
  return jsonResult({ count: list.length, webhooks: list });
});

server.tool("mail_webhook_clear", "RISKY: Clear all stored local webhook payloads. Ask the user to confirm first, then pass confirm: true.", {
  confirm: z.boolean().default(false),
}, async ({ confirm }) => {
  if (!confirm) return jsonResult({ confirmationRequired: true, risk: "Clears all saved local webhook payloads.", message: "Ask the user to confirm before retrying mail_webhook_clear with confirm: true." });
  mkdirSync(path.dirname(WEBHOOK_FILE), { recursive: true });
  writeFileSync(WEBHOOK_FILE, "[]\n", "utf8");
  return jsonResult({ cleared: true });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
