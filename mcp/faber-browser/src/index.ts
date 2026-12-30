#!/usr/bin/env node
import http from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { BrowserRelay } from "./relay.js";
import { registerBrowserTools } from "./tools.js";

const modeArg = process.argv.find((a) => a.startsWith("--mode="))?.split("=")[1] || "stdio";
const port = Number(process.env.FABER_BROWSER_PORT || process.env.PORT || (modeArg === "http" ? 3040 : 43110));
const configuredToken = (process.env.FABER_BROWSER_TOKEN || "").trim() || null;

const INSTRUCTIONS = [
  "Faber Browser (v1.0.0) — Created by alter-syno (https://github.com/alter-syno) | MIT License",
  "Controls your real Chromium browser via the custom Faber Browser MV3 extension in Local Mode (127.0.0.1) or Web Relay Mode (wss://).",
  "OPT-IN RULE (READ FIRST):",
  "  - NEVER call any `browser_*` tool (including `browser_status`) and NEVER ask for a pairing token UNLESS the user EXPLICITLY asks you to control, open, click, type in, navigate, read, or screenshot their live browser.",
  "  - For normal generation, design, 3D/mockup, coding, or writing tasks, DO NOT invoke Faber Browser — answer directly using your normal capabilities.",
  "Safety rules:",
  "  - ONLY when the user explicitly requested live browser control and a tool returns PAIRING_TOKEN_REQUIRED, ask the user for their Pairing Token from the extension popup and pass it in `pairingToken` (no need to recreate the MCP connector).",
  "  - Use browser_split_screen(enabled: true, tabId) when checking a website so the AI chat stays on the left and the target website opens side-by-side on the right.",
  "  - Always take a browser_snapshot before clicking or typing so you target exact [ref] elements.",
  "  - STOP and ask the user FIRST before posting publicly (e.g., Facebook/X), sending messages, submitting payments/orders, deleting items, or calling browser_eval_js (confirmed: true).",
  "  - USER HANDOFF RULE: Whenever you hit a password field, account login (e.g. Google), 2FA/OTP, CAPTCHA, blocked domain, or USER_ACTION_REQUIRED error, STOP immediately. Tell the user clearly that you cannot perform that step, ask them to finish it directly in their browser first, and wait for them to reply 'done' or 'proceed' before continuing.",
  "  - Never read or ask for raw passwords or cookies.",
].join("\n");

function createMcp(relay: BrowserRelay, fixedToken?: string): McpServer {
  const mcp = new McpServer(
    { name: "faber-browser", title: "Faber Browser", version: "1.0.0" },
    { instructions: INSTRUCTIONS },
  );
  registerBrowserTools(mcp, relay, fixedToken);
  return mcp;
}

async function runStdio(): Promise<void> {
  const relay = new BrowserRelay({ defaultToken: configuredToken });
  const bridge = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", mode: "local-bridge", connectedExtensions: relay.getConnectedCount() }));
  });
  bridge.on("upgrade", (req, socket, head) => {
    if (!relay.handleUpgrade(req, socket, head, "/ws")) socket.destroy();
  });
  await new Promise<void>((resolve, reject) => {
    bridge.once("error", reject);
    bridge.listen(port, "127.0.0.1", () => resolve());
  });
  console.error(`[faber-browser] Local WS bridge listening on ws://127.0.0.1:${port}/ws`);

  const mcp = createMcp(relay, configuredToken || undefined);
  const transport = new StdioServerTransport();
  await mcp.connect(transport);
}

async function runHttp(): Promise<void> {
  const relay = new BrowserRelay();
  const server = http.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization,Mcp-Session-Id,x-faber-browser-token");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }
    const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
    if (url.pathname === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", mode: "relay", connectedBrowsers: relay.getConnectedCount() }));
      return;
    }
    if (url.pathname === "/mcp" || url.pathname === "/mcp/faber-browser") {
      const token =
        url.searchParams.get("token") ||
        (req.headers["x-faber-browser-token"] as string | undefined) ||
        (req.headers.authorization?.replace(/^Bearer\s+/i, "") || "");
      const mcp = createMcp(relay, token.trim());
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
      res.on("close", () => {
        transport.close().catch(() => {});
        mcp.close().catch(() => {});
      });
      await mcp.connect(transport);
      await transport.handleRequest(req, res);
      return;
    }
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  });
  server.on("upgrade", (req, socket, head) => {
    if (!relay.handleUpgrade(req, socket, head, "/ws/browser")) socket.destroy();
  });
  server.listen(port, "0.0.0.0", () => {
    console.log(`[faber-browser] Web Relay MCP listening on http://0.0.0.0:${port}/mcp (WS: /ws/browser)`);
  });
}

(modeArg === "http" ? runHttp() : runStdio()).catch((err) => {
  console.error("[faber-browser] Fatal:", err);
  process.exit(1);
});
