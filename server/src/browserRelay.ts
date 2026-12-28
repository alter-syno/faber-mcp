import crypto from "node:crypto";
import type http from "node:http";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebSocket, WebSocketServer } from "ws";
import { z } from "zod";

interface PendingCall {
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
  timer: NodeJS.Timeout;
}

export class RemoteBrowserRelay {
  private readonly wss: WebSocketServer;
  private readonly clients = new Map<string, WebSocket>();
  private readonly pending = new Map<string, PendingCall>();

  constructor(private readonly timeoutMs = 20_000) {
    this.wss = new WebSocketServer({ noServer: true, maxPayload: 10 * 1024 * 1024 });

    this.wss.on("connection", (socket: WebSocket, _req: http.IncomingMessage, token: string) => {
      const prev = this.clients.get(token);
      if (prev && prev.readyState === WebSocket.OPEN) {
        try {
          prev.close(1000, "replaced_by_new_connection");
        } catch {
          // ignore
        }
      }
      this.clients.set(token, socket);

      const pingTimer = setInterval(() => {
        if (socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify({ type: "ping" }));
        }
      }, 20_000);

      socket.on("message", (raw: Buffer) => {
        let msg: { id?: string; ok?: boolean; result?: unknown; error?: string; type?: string };
        try {
          msg = JSON.parse(raw.toString("utf8"));
        } catch {
          return;
        }
        if (msg.type === "hello" || msg.type === "pong" || !msg.id) return;
        const call = this.pending.get(msg.id);
        if (!call) return;
        clearTimeout(call.timer);
        this.pending.delete(msg.id);
        if (msg.ok) call.resolve(msg.result);
        else call.reject(new Error(msg.error || "Browser command failed."));
      });

      socket.on("close", () => {
        clearInterval(pingTimer);
        if (this.clients.get(token) === socket) this.clients.delete(token);
      });

      socket.on("error", () => {
        clearInterval(pingTimer);
      });
    });
  }

  handleUpgrade(req: http.IncomingMessage, socket: import("node:stream").Duplex, head: Buffer): boolean {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    if (reqUrl.pathname !== "/ws/browser") return false;

    const token = (reqUrl.searchParams.get("token") || "").trim();
    if (!token || token.length < 16) {
      socket.write("HTTP/1.1 401 Unauthorized\r\n\r\nMissing or invalid pairing token.");
      socket.destroy();
      return true;
    }

    this.wss.handleUpgrade(req, socket, head, (ws) => {
      this.wss.emit("connection", ws, req, token);
    });
    return true;
  }

  isConnected(token: string): boolean {
    const ws = this.clients.get(token);
    return Boolean(ws && ws.readyState === WebSocket.OPEN);
  }

  getConnectedCount(): number {
    let count = 0;
    for (const ws of this.clients.values()) {
      if (ws.readyState === WebSocket.OPEN) count++;
    }
    return count;
  }

  async sendCommand(token: string, action: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const clean = token.trim();
    if (!clean || clean.length < 16) {
      throw new Error("Missing pairing token. Copy your Web MCP URL from the Faber Browser extension popup (?token=<PAIRING_CODE>).");
    }
    const ws = this.clients.get(clean);
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      throw new Error("Faber Browser extension is not connected for this pairing token. Open the extension popup, choose Web Relay, and click Connect.");
    }

    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timed out waiting for browser response to '${action}'.`));
      }, this.timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      try {
        ws.send(JSON.stringify({ id, action, params }));
      } catch (err) {
        clearTimeout(timer);
        this.pending.delete(id);
        reject(err instanceof Error ? err : new Error(String(err)));
      }
    });
  }
}

function jsonText(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function errText(err: unknown) {
  return { isError: true, content: [{ type: "text" as const, text: err instanceof Error ? err.message : String(err) }] };
}

export function registerRemoteBrowserTools(server: McpServer, relay: RemoteBrowserRelay, token: string): void {
  const run = async (action: string, params: Record<string, unknown>) => {
    try {
      return jsonText(await relay.sendCommand(token, action, params));
    } catch (err) {
      return errText(err);
    }
  };

  server.tool("browser_status", "Check whether your Faber Browser extension is connected to the Web Relay.", {}, async () =>
    jsonText({ connected: token.length >= 16 && relay.isConnected(token) }),
  );
  server.tool("browser_list_tabs", "List all open browser tabs.", {}, async () => run("list_tabs", {}));
  server.tool("browser_open_tab", "Open a new browser tab.", { url: z.string().url(), active: z.boolean().optional() }, async (p) => run("open_tab", p));
  server.tool("browser_close_tab", "Close a browser tab.", { tabId: z.number().int().optional() }, async (p) => run("close_tab", p));
  server.tool("browser_focus_tab", "Switch focus to a browser tab.", { tabId: z.number().int() }, async (p) => run("focus_tab", p));
  server.tool("browser_navigate", "Navigate a tab to an http/https URL.", { url: z.string().url(), tabId: z.number().int().optional() }, async (p) => run("navigate", p));
  server.tool("browser_reload", "Reload a tab.", { tabId: z.number().int().optional(), bypassCache: z.boolean().optional() }, async (p) => run("reload", p));
  server.tool("browser_go_back", "Go back in history.", { tabId: z.number().int().optional() }, async (p) => run("go_back", p));
  server.tool("browser_go_forward", "Go forward in history.", { tabId: z.number().int().optional() }, async (p) => run("go_forward", p));
  server.tool("browser_snapshot", "Read a compact DOM/interactive snapshot with [ref] IDs.", {
    tabId: z.number().int().optional(),
    maxElements: z.number().int().min(20).max(200).optional(),
    maxTextChars: z.number().int().min(500).max(12000).optional(),
  }, async (p) => run("get_page_snapshot", p));
  server.tool("browser_click", "Click an element by ref, selector, or text. Ask the user FIRST before posting, sending messages, paying, or deleting.", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    text: z.string().optional(),
  }, async (p) => run("click", p));
  server.tool("browser_type", "Type text into an input/textarea/contenteditable element. Refuses password fields (USER_ACTION_REQUIRED): tell the user to complete login/password/2FA in their browser first and reply 'done' or 'proceed' to continue.", {
    text: z.string(),
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    clear: z.boolean().optional(),
    pressEnter: z.boolean().optional(),
  }, async (p) => run("type_text", p));
  server.tool("browser_press_key", "Send a keyboard key event.", { key: z.string(), tabId: z.number().int().optional() }, async (p) => run("press_key", p));
  server.tool("browser_scroll", "Scroll the page.", { tabId: z.number().int().optional(), dx: z.number().optional(), dy: z.number().optional() }, async (p) => run("scroll", p));
  server.tool("browser_extract_text", "Extract visible text from the page or selector.", {
    tabId: z.number().int().optional(),
    selector: z.string().optional(),
    maxChars: z.number().int().min(200).max(20000).optional(),
  }, async (p) => run("extract_text", p));
  server.tool("browser_screenshot", "Capture a visible screenshot of the active tab.", {
    tabId: z.number().int().optional(),
    format: z.enum(["jpeg", "png"]).optional(),
  }, async (p) => {
    try {
      const result = (await relay.sendCommand(token, "screenshot", p)) as { tabId: number; title?: string; url?: string; dataUrl: string };
      const match = /^data:(image\/[a-z]+);base64,(.+)$/.exec(result.dataUrl || "");
      if (!match) return jsonText(result);
      return {
        content: [
          { type: "text" as const, text: `Screenshot of ${result.title || result.url || `tab ${result.tabId}`}` },
          { type: "image" as const, mimeType: match[1], data: match[2] },
        ],
      };
    } catch (err) {
      return errText(err);
    }
  });
  server.tool("browser_eval_js", "Evaluate JavaScript in tab MAIN world. Confirm-first: ask the user before passing confirmed: true.", {
    code: z.string(),
    tabId: z.number().int().optional(),
    confirmed: z.boolean().optional(),
  }, async (p) => run("eval_js", p));
}
