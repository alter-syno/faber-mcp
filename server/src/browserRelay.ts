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
  private readonly externalRelayUrl: string | null;
  private readonly externalRelayKey: string | null;
  private readonly clientProxyUrl: string;

  constructor(private readonly timeoutMs = 20_000) {
    this.externalRelayUrl = (process.env.FABER_BROWSER_RELAY_URL || "").trim().replace(/\/+$/, "") || null;
    this.externalRelayKey = (process.env.FABER_BROWSER_RELAY_KEY || "").trim() || null;
    this.clientProxyUrl = (process.env.FABER_BROWSER_PROXY_URL || "https://fabermcp.vercel.app/api/browser").trim().replace(/\/+$/, "");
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

  async checkConnected(token: string): Promise<boolean> {
    const clean = token.trim();
    if (clean.length < 16) return false;
    // Check local WS map first
    if (this.isConnected(clean)) return true;
    // Otherwise check the Rust relay (via direct env URL or Vercel /api/browser proxy)
    try {
      const endpoint = this.externalRelayUrl
        ? `${this.externalRelayUrl}/status?token=${encodeURIComponent(clean)}`
        : null;
      if (endpoint) {
        const resp = await fetch(endpoint, { signal: AbortSignal.timeout(4000) });
        const data = (await resp.json().catch(() => ({}))) as { connected?: boolean };
        return Boolean(data.connected);
      }
      const cfgResp = await fetch(this.clientProxyUrl, { signal: AbortSignal.timeout(4000) });
      const cfg = (await cfgResp.json().catch(() => ({}))) as { wsUrl?: string };
      if (!cfg.wsUrl) return false;
      const httpBase = cfg.wsUrl.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:").replace(/\/ws\/browser\/?$/i, "");
      const statusResp = await fetch(`${httpBase}/status?token=${encodeURIComponent(clean)}`, { signal: AbortSignal.timeout(4000) });
      const data = (await statusResp.json().catch(() => ({}))) as { connected?: boolean };
      return Boolean(data.connected);
    } catch {
      return false;
    }
  }

  async sendCommand(token: string, action: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const clean = token.trim();
    if (!clean || clean.length < 16) {
      throw new Error(
        "PAIRING_TOKEN_REQUIRED (Faber Browser ONLY): If the user did NOT explicitly ask to control or inspect their live browser, DO NOT ask them for a pairing token — ignore Faber Browser and answer their request directly (or use search_skills/get_skill). ONLY if the user explicitly asked for live browser control, ask them to paste their Pairing Token from the Faber Browser extension popup into chat and pass it in `pairingToken`.",
      );
    }

    const safeToRetry = new Set(["list_tabs", "get_page_snapshot", "extract_text", "list_images"]);
    try {
      return await this.sendCommandOnce(clean, action, params);
    } catch (err) {
      const msg = String(err instanceof Error ? err.message : err);
      const transient = /timed out|disconnected|socket|502|504/i.test(msg);
      if (transient && safeToRetry.has(action)) {
        await new Promise((r) => setTimeout(r, 400));
        return this.sendCommandOnce(clean, action, params);
      }
      throw err;
    }
  }

  private async sendCommandOnce(clean: string, action: string, params: Record<string, unknown> = {}): Promise<unknown> {

    // 1. If a direct Rust relay URL is configured in env, call it directly
    if (this.externalRelayUrl) {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (this.externalRelayKey) headers["x-relay-key"] = this.externalRelayKey;
      const resp = await fetch(`${this.externalRelayUrl}/command`, {
        method: "POST",
        headers,
        body: JSON.stringify({ token: clean, action, params, timeout_ms: this.timeoutMs }),
        signal: AbortSignal.timeout(this.timeoutMs + 2000),
      });
      const data = (await resp.json().catch(() => ({}))) as { ok?: boolean; result?: unknown; error?: string };
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || `Rust relay returned HTTP ${resp.status}`);
      }
      return data.result;
    }

    // 2. If connected to this Node process's built-in WS, use it
    const ws = this.clients.get(clean);
    if (ws && ws.readyState === WebSocket.OPEN) {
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

    // 3. Otherwise forward through the Vercel client proxy (/api/browser -> Rust relay)
    const proxyResp = await fetch(this.clientProxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: clean, action, params, timeout_ms: this.timeoutMs }),
      signal: AbortSignal.timeout(this.timeoutMs + 2000),
    });
    const proxyData = (await proxyResp.json().catch(() => ({}))) as { ok?: boolean; result?: unknown; error?: string };
    if (!proxyResp.ok || !proxyData.ok) {
      throw new Error(
        proxyData.error ||
          "Faber Browser extension is not connected for this pairing token. Open the extension popup, choose Web Relay, and click Connect.",
      );
    }
    return proxyData.result;
  }
}

function normalizeBrowserUrl(raw: string): string {
  const s = raw.trim();
  const md = s.match(/\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/i);
  if (md?.[1]) return md[1].trim();
  return s.replace(/^<(.+)>$/, "$1").replace(/^["'`]+|["'`]+$/g, "").trim();
}

function jsonText(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function errText(err: unknown) {
  return { isError: true, content: [{ type: "text" as const, text: err instanceof Error ? err.message : String(err) }] };
}

const tokenField = {
  pairingToken: z
    .string()
    .optional()
    .describe("Optional Faber Browser extension pairing token. Only ask the user for this if they EXPLICITLY requested live browser control and no token is set."),
};

const PAIRING_HINT =
  "PAIRING_TOKEN_REQUIRED (Faber Browser ONLY): If the user did NOT explicitly ask to control or inspect their live browser, DO NOT ask them for a pairing token — ignore Faber Browser and fulfill their request directly (or use search_skills/get_skill). ONLY if the user explicitly asked for live browser control, ask them to paste their Pairing Token from the Faber Browser extension popup into chat and pass it in `pairingToken`.";

function buildUniversalUrl(hostRaw: string, pathRaw = "", protocol = "https"): string {
  // Strip any accidental markdown link, angle brackets, quotes, or scheme
  let host = hostRaw.trim();
  const md = host.match(/\[[^\]]*\]\((?:https?:\/\/)?([^)\s]+)\)/i);
  if (md?.[1]) host = md[1].trim();
  host = host
    .replace(/^<(.+)>$/, "$1")
    .replace(/^["'`]+|["'`]+$/g, "")
    .replace(/^https?:\/\//i, "")
    .trim();

  // If the AI passed a full host/path in `host` (e.g. "mail.google.com/mail/u/0/#inbox?compose=new"), split it cleanly
  let path = pathRaw.trim();
  const slashIdx = host.search(/[/?#]/);
  if (slashIdx !== -1 && !path) {
    path = host.slice(slashIdx);
    host = host.slice(0, slashIdx);
  } else if (slashIdx !== -1) {
    host = host.slice(0, slashIdx);
  }

  host = host.replace(/\/+$/, "");
  if (!host) {
    throw new Error("A valid domain/host is required (e.g. 'mail.google.com' or 'example.com').");
  }
  const scheme = protocol === "http" ? "http" : "https";
  const normalizedPath = path
    ? path.startsWith("/") || path.startsWith("?") || path.startsWith("#")
      ? path
      : `/${path}`
    : "";
  return `${scheme}://${host}${normalizedPath}`;
}

export const BROWSER_TOOL_COUNT = 28;

export function registerRemoteBrowserTools(server: McpServer, relay: RemoteBrowserRelay, defaultToken: string): void {
  const resolveToken = (override?: string) => (override || defaultToken || "").trim();

  const run = async (action: string, params: Record<string, unknown>, tokenOverride?: string) => {
    const tok = resolveToken(tokenOverride);
    if (!tok) return errText(PAIRING_HINT);
    try {
      return jsonText(await relay.sendCommand(tok, action, params));
    } catch (err) {
      return errText(err);
    }
  };

  server.tool(
    "browser_status",
    "[OPT-IN ONLY: call ONLY when the user explicitly asks to control/inspect their live browser — NEVER call to pre-check connection for normal creative, 3D/mockup, coding, writing, or skill requests.] Check whether the Faber Browser extension is connected.",
    { ...tokenField },
    async ({ pairingToken }) => {
      const tok = resolveToken(pairingToken);
      if (!tok) return jsonText({ connected: false, actionRequired: PAIRING_HINT });
      return jsonText({ connected: await relay.checkConnected(tok) });
    },
  );
  server.tool("browser_list_tabs", "[OPT-IN ONLY: call ONLY when the user explicitly asks to inspect/control their live browser.] List all open browser tabs.", { ...tokenField }, async ({ pairingToken }) => run("list_tabs", {}, pairingToken));
  server.tool("browser_open_tab", "[OPT-IN ONLY: call ONLY when the user explicitly asks to open a site in their live browser.] Open a new browser tab. For AI clients that block full URLs or wrap them in markdown, prefer browser_open_site with bare `host` + optional `path`.", { url: z.string().min(1), active: z.boolean().optional(), ...tokenField }, async ({ pairingToken, url, ...p }) => run("open_tab", { ...p, url: normalizeBrowserUrl(url) }, pairingToken));
  server.tool("browser_open_site", "[OPT-IN ONLY: call ONLY when the user explicitly asks to open/visit a site in their live browser — NEVER call for normal generation, design, 3D mockup, or coding requests.] Universal site opener/navigator for ANY website using bare `host` + optional `path`.", {
    host: z.string().min(1).describe("Bare domain name only (e.g. 'mail.google.com', 'claude.ai', 'github.com', 'example.com'). No scheme or markdown links needed."),
    path: z.string().optional().describe("Optional path, query, or hash (e.g. '/mail/u/0/#inbox?compose=new', '/new', '/search?q=hello')."),
    protocol: z.enum(["https", "http"]).optional().describe("Defaults to 'https'."),
    tabId: z.number().int().optional().describe("If provided, navigates this existing tab; otherwise opens a new tab."),
    ...tokenField,
  }, async ({ pairingToken, host, path, protocol, tabId }) => {
    const resolved = buildUniversalUrl(host, path || "", protocol || "https");
    if (typeof tabId === "number") return run("navigate", { tabId, url: resolved }, pairingToken);
    return run("open_tab", { url: resolved, active: true }, pairingToken);
  });
  server.tool("browser_close_tab", "Close a browser tab.", { tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("close_tab", p, pairingToken));
  server.tool("browser_focus_tab", "Switch focus to a browser tab.", { tabId: z.number().int(), ...tokenField }, async ({ pairingToken, ...p }) => run("focus_tab", p, pairingToken));
  server.tool("browser_split_screen", "Split browser side-by-side (AI chat left, website right) so the user can watch live actions. Pass enabled: false to merge tabs back.", {
    tabId: z.number().int().optional(),
    enabled: z.boolean().optional(),
    ...tokenField,
  }, async ({ pairingToken, enabled, tabId }) => run("split_screen", { tabId, enabled: enabled !== false }, pairingToken));
  server.tool("browser_navigate", "Navigate a tab to an http/https URL (plain URL string, never markdown links).", { url: z.string().min(1), tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, url, ...p }) => run("navigate", { ...p, url: normalizeBrowserUrl(url) }, pairingToken));
  server.tool("browser_reload", "Reload a tab.", { tabId: z.number().int().optional(), bypassCache: z.boolean().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("reload", p, pairingToken));
  server.tool("browser_go_back", "Go back in history.", { tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("go_back", p, pairingToken));
  server.tool("browser_go_forward", "Go forward in history.", { tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("go_forward", p, pairingToken));
  server.tool("browser_snapshot", "[OPT-IN ONLY: call ONLY when the user explicitly asks to inspect/control their live browser.] Read a compact DOM/interactive snapshot with [ref] IDs.", {
    tabId: z.number().int().optional(),
    maxElements: z.number().int().min(20).max(200).optional(),
    maxTextChars: z.number().int().min(500).max(12000).optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("get_page_snapshot", p, pairingToken));
  server.tool("browser_click", "Click an element by gliding the visible animated AI mouse cursor to it and firing a real trusted CDP mouse click (works with Copy buttons, Clipboard API, dropdowns). Ask FIRST before posting, sending messages, paying, or deleting.", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    text: z.string().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("click", p, pairingToken));
  server.tool("browser_move_mouse", "Smoothly glide the visible animated AI mouse cursor to an element (ref/selector/text) or (x, y) coordinates and fire a real CDP mouseMoved event.", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    text: z.string().optional(),
    x: z.number().optional(),
    y: z.number().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("move_mouse", p, pairingToken));
  server.tool("browser_hover", "Move the visible AI mouse cursor over an element and hover.", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    text: z.string().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("hover", p, pairingToken));
  server.tool(
    "browser_batch",
    "Execute multiple browser actions continuously in ONE single fast MCP call (avoids repeated 'Connecting to Faber MCP' prompts). Use whenever doing 2+ steps in sequence (click, type_text, press_key, shortcut, scroll, get_page_snapshot, extract_text, navigate, split_screen, etc.).",
    {
      steps: z
        .array(
          z.object({
            action: z.string(),
            params: z.record(z.unknown()).optional(),
            delayMs: z.number().int().min(0).max(3000).optional(),
          }),
        )
        .min(1)
        .max(25),
      stopOnError: z.boolean().optional(),
      ...tokenField,
    },
    async ({ pairingToken, steps, stopOnError }) =>
      run("batch", { steps, stopOnError: stopOnError !== false }, pairingToken),
  );
  server.tool("browser_copy", "Copy explicit text, an element's text/value, or the selection directly to the clipboard.", {
    tabId: z.number().int().optional(),
    text: z.string().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("copy_to_clipboard", p, pairingToken));
  server.tool("browser_paste", "Paste the current clipboard text into the active/target element while preserving line breaks and paragraph spacing. Returns valueAfter, expectedNewlines, actualNewlines, and formatPreserved so you MUST verify formatting looks right before posting/sending. Refuses password fields.", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    pressEnter: z.boolean().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("paste_from_clipboard", p, pairingToken));
  server.tool("browser_type", "Type text into an input/textarea/contenteditable element while preserving line breaks and paragraph spacing (synthetic paste + line-by-line fallback for rich editors like Facebook/LinkedIn/X). For email/tag/recipient chips (like Gmail To), pass pressEnter: true so the chip commits. Returns valueAfter, expectedNewlines, actualNewlines, and formatPreserved — ALWAYS check that paragraph formatting is clean and intact before posting or sending. Refuses password fields (USER_ACTION_REQUIRED).", {
    text: z.string(),
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    clear: z.boolean().optional(),
    pressEnter: z.boolean().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("type_text", p, pairingToken));
  server.tool("browser_press_key", "Send a real trusted CDP keyboard key or shortcut (e.g. Enter, Escape, Tab, ArrowDown, Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+Enter) with a live keycap badge.", { key: z.string(), tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("press_key", p, pairingToken));
  server.tool("browser_shortcut", "Fire a keyboard shortcut combo via real trusted CDP events (e.g. Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+Enter, Alt+Left).", { shortcut: z.string(), tabId: z.number().int().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("shortcut", p, pairingToken));
  server.tool("browser_scroll", "Scroll the page.", { tabId: z.number().int().optional(), dx: z.number().optional(), dy: z.number().optional(), ...tokenField }, async ({ pairingToken, ...p }) => run("scroll", p, pairingToken));
  server.tool("browser_list_images", "List all visible images on the page (PNG/JPEG/WebP/GIF/AVIF/SVG/canvas/CSS background-image) with [imgN] refs, alt text, and dimensions.", {
    tabId: z.number().int().optional(),
    maxImages: z.number().int().min(5).max(80).optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("list_images", p, pairingToken));
  server.tool("browser_read_image", "[OPT-IN ONLY: call ONLY when the user explicitly asks to inspect an image in their live browser tab.] Read and visually SEE any image on the page (PNG, JPEG, WebP, GIF, AVIF, BMP, ICO, inline SVG, canvas, CSS background-image, or direct URL).", {
    tabId: z.number().int().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    url: z.string().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => {
    const tok = resolveToken(pairingToken);
    if (!tok) return errText(PAIRING_HINT);
    try {
      const result = (await relay.sendCommand(tok, "read_image", p)) as {
        mimeType?: string; data?: string; alt?: string; url?: string; bytes?: number; markup?: string;
      };
      if (!result.data || !result.mimeType) return jsonText(result);
      return {
        content: [
          {
            type: "text" as const,
            text: `Image (${result.mimeType}${result.bytes ? `, ${Math.round(result.bytes / 1024)} KB` : ""})${result.alt ? ` — alt: "${result.alt}"` : ""}${result.url ? ` — ${result.url}` : ""}${result.markup ? `\n\nSVG markup:\n${result.markup}` : ""}`,
          },
          { type: "image" as const, mimeType: result.mimeType, data: result.data },
        ],
      };
    } catch (err) {
      return errText(err);
    }
  });
  server.tool("browser_download", "Download any asset or file (image, SVG, canvas, PDF, ZIP, video, audio, or link URL) to the user's Downloads folder.", {
    tabId: z.number().int().optional(),
    url: z.string().optional(),
    ref: z.string().optional(),
    selector: z.string().optional(),
    filename: z.string().optional(),
    saveAs: z.boolean().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("download", p, pairingToken));
  server.tool("browser_extract_text", "Extract visible text from the page or selector.", {
    tabId: z.number().int().optional(),
    selector: z.string().optional(),
    maxChars: z.number().int().min(200).max(20000).optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("extract_text", p, pairingToken));
  server.tool("browser_screenshot", "[OPT-IN ONLY: call ONLY when the user explicitly asks to screenshot their live browser tab — NEVER call for normal design/mockup/code generation.] Capture a clean screenshot of the active tab (auto-hides AI cursor/glow during capture) and return the actual image so the AI can view, analyze, or generate code/designs from it. Set download: true to also save it to the user's Downloads folder.", {
    tabId: z.number().int().optional(),
    format: z.enum(["jpeg", "png"]).optional(),
    quality: z.number().int().min(40).max(100).optional(),
    download: z.boolean().optional(),
    filename: z.string().optional(),
    ...tokenField,
  }, async ({ pairingToken, ...p }) => {
    const tok = resolveToken(pairingToken);
    if (!tok) return errText(PAIRING_HINT);
    try {
      const result = (await relay.sendCommand(tok, "screenshot", p)) as {
        tabId: number;
        title?: string;
        url?: string;
        downloaded?: boolean;
        filename?: string | null;
        dataUrl: string;
      };
      const match = /^data:(image\/[a-z]+);base64,(.+)$/.exec(result.dataUrl || "");
      if (!match) return jsonText(result);
      const savedNote = result.downloaded && result.filename ? ` (saved as ${result.filename})` : "";
      return {
        content: [
          { type: "text" as const, text: `Screenshot of ${result.title || result.url || `tab ${result.tabId}`}${savedNote}` },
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
    ...tokenField,
  }, async ({ pairingToken, ...p }) => run("eval_js", p, pairingToken));
}
