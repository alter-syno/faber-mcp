import crypto from "node:crypto";
import type http from "node:http";
import { WebSocket, WebSocketServer } from "ws";

interface PendingCall {
  resolve: (value: unknown) => void;
  reject: (err: Error) => void;
  timer: NodeJS.Timeout;
}

export class BrowserRelay {
  private readonly wss: WebSocketServer;
  private readonly clients = new Map<string, WebSocket>();
  private readonly pending = new Map<string, PendingCall>();
  private readonly defaultToken: string | null;
  private readonly timeoutMs: number;

  constructor(options: { defaultToken?: string | null; timeoutMs?: number } = {}) {
    this.defaultToken = options.defaultToken?.trim() || null;
    this.timeoutMs = options.timeoutMs ?? 20_000;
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
        if (msg.type === "hello" || msg.type === "pong") return;
        if (!msg.id) return;
        const call = this.pending.get(msg.id);
        if (!call) return;
        clearTimeout(call.timer);
        this.pending.delete(msg.id);
        if (msg.ok) call.resolve(msg.result);
        else call.reject(new Error(msg.error || "Browser command failed."));
      });

      socket.on("close", () => {
        clearInterval(pingTimer);
        if (this.clients.get(token) === socket) {
          this.clients.delete(token);
        }
      });

      socket.on("error", () => {
        clearInterval(pingTimer);
      });
    });
  }

  handleUpgrade(req: http.IncomingMessage, socket: import("node:stream").Duplex, head: Buffer, expectedPath: string): boolean {
    const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
    if (reqUrl.pathname !== expectedPath) return false;

    const token = (reqUrl.searchParams.get("token") || "").trim();
    if (!token || token.length < 16) {
      socket.write("HTTP/1.1 401 Unauthorized\r\n\r\nMissing or invalid pairing token.");
      socket.destroy();
      return true;
    }
    if (this.defaultToken && token !== this.defaultToken) {
      socket.write("HTTP/1.1 403 Forbidden\r\n\r\nPairing token mismatch.");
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
    const resolvedToken = (token || this.defaultToken || "").trim();
    if (!resolvedToken) {
      throw new Error("Missing pairing token. Copy the pairing token from the Faber Browser extension popup.");
    }
    const ws = this.clients.get(resolvedToken);
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      throw new Error(
        "Faber Browser extension is not connected for this pairing token. Open the extension popup, verify the mode/token, and click Connect.",
      );
    }

    const id = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timed out waiting for browser extension response to '${action}'.`));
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

  close(): void {
    for (const [, call] of this.pending) {
      clearTimeout(call.timer);
      call.reject(new Error("Relay shutting down."));
    }
    this.pending.clear();
    for (const ws of this.clients.values()) {
      try {
        ws.close(1001, "shutdown");
      } catch {
        // ignore
      }
    }
    this.clients.clear();
    this.wss.close();
  }
}
