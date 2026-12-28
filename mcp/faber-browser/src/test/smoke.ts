import assert from "node:assert/strict";
import http from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebSocket } from "ws";
import { BrowserRelay } from "../relay.js";
import { registerBrowserTools } from "../tools.js";

const token = "test_pairing_token_1234567890abcdef";
const relay = new BrowserRelay();
const server = http.createServer();
server.on("upgrade", (req, socket, head) => {
  if (!relay.handleUpgrade(req, socket, head, "/ws/browser")) socket.destroy();
});

await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", () => resolve()));
const addr = server.address();
const port = typeof addr === "object" && addr ? addr.port : 0;

const ws = new WebSocket(`ws://127.0.0.1:${port}/ws/browser?token=${token}`);
await new Promise<void>((resolve) => ws.once("open", () => resolve()));

ws.on("message", (raw) => {
  const msg = JSON.parse(raw.toString("utf8")) as { id?: string; action?: string };
  if (msg.id && msg.action === "list_tabs") {
    ws.send(JSON.stringify({ id: msg.id, ok: true, result: [{ id: 1, title: "Example", url: "https://example.com" }] }));
  }
});

assert.equal(relay.isConnected(token), true, "Expected extension to be connected");
const tabs = await relay.sendCommand(token, "list_tabs", {});
assert.deepEqual(tabs, [{ id: 1, title: "Example", url: "https://example.com" }]);

const mcp = new McpServer({ name: "browser-smoke", version: "1.0.0" });
registerBrowserTools(mcp, relay, token);

ws.close();
relay.close();
server.close();
console.log("faber-browser smoke test passed (WS pairing + relay round-trip + MCP tool registration verified)");
