import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { BrowserRelay } from "./relay.js";

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function errorResult(err: unknown) {
  return {
    isError: true,
    content: [{ type: "text" as const, text: err instanceof Error ? err.message : String(err) }],
  };
}

const tokenField = {
  pairingToken: z
    .string()
    .optional()
    .describe("Optional Faber Browser extension pairing token. Only ask the user for this if they EXPLICITLY requested live browser control and no token is set."),
};

const PAIRING_HINT =
  "PAIRING_TOKEN_REQUIRED (Faber Browser ONLY): If the user did NOT explicitly ask to control or inspect their live browser, DO NOT ask them for a pairing token — ignore Faber Browser and answer their request directly. ONLY if the user explicitly requested live browser control, ask them to paste their Pairing Token from the Faber Browser extension popup into chat and pass it in `pairingToken`.";

function normalizeBrowserUrl(raw: string): string {
  const s = raw.trim();
  const md = s.match(/\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/i);
  if (md?.[1]) return md[1].trim();
  return s.replace(/^<(.+)>$/, "$1").replace(/^["'`]+|["'`]+$/g, "").trim();
}

export function registerBrowserTools(server: McpServer, relay: BrowserRelay, fixedToken?: string): void {
  const resolveToken = (override?: string) => (override || fixedToken || "").trim();

  async function run(action: string, params: Record<string, unknown>, tokenOverride?: string) {
    const tok = resolveToken(tokenOverride);
    if (!tok) return errorResult(PAIRING_HINT);
    try {
      const result = await relay.sendCommand(tok, action, params);
      return jsonResult(result);
    } catch (err) {
      return errorResult(err);
    }
  }

  server.tool(
    "browser_status",
    "[OPT-IN ONLY: call ONLY when the user explicitly asks to control/inspect their live browser — NEVER call to pre-check connection for normal creative, 3D/mockup, coding, or writing requests.] Check whether the Faber Browser Chromium extension is connected.",
    { ...tokenField },
    async ({ pairingToken }) => {
      const tok = resolveToken(pairingToken);
      if (!tok) return jsonResult({ connected: false, actionRequired: PAIRING_HINT });
      return jsonResult({ connected: relay.isConnected(tok) });
    },
  );

  server.tool(
    "browser_list_tabs",
    "[OPT-IN ONLY: call ONLY when the user explicitly asks to inspect/control their live browser.] List all open browser tabs (id, title, url, active, blocked).",
    { ...tokenField },
    async ({ pairingToken }) => run("list_tabs", {}, pairingToken),
  );

  server.tool(
    "browser_open_tab",
    "[OPT-IN ONLY: call ONLY when the user explicitly asks to open a URL in their live browser.] Open a new browser tab at the given URL.",
    { url: z.string().min(1), active: z.boolean().optional(), ...tokenField },
    async ({ url, active, pairingToken }) => run("open_tab", { url: normalizeBrowserUrl(url), active }, pairingToken),
  );

  server.tool(
    "browser_close_tab",
    "Close a browser tab by tabId (or the active tab if omitted).",
    { tabId: z.number().int().optional(), ...tokenField },
    async ({ tabId, pairingToken }) => run("close_tab", { tabId }, pairingToken),
  );

  server.tool(
    "browser_focus_tab",
    "Focus/switch to a browser tab by tabId.",
    { tabId: z.number().int(), ...tokenField },
    async ({ tabId, pairingToken }) => run("focus_tab", { tabId }, pairingToken),
  );

  server.tool(
    "browser_split_screen",
    "Arrange browser into side-by-side split screen (AI chat on the left, target website on the right) so the user can watch live actions. Set enabled: false to merge tabs back.",
    {
      tabId: z.number().int().optional(),
      enabled: z.boolean().optional(),
      ...tokenField,
    },
    async ({ tabId, enabled, pairingToken }) =>
      run("split_screen", { tabId, enabled: enabled !== false }, pairingToken),
  );

  server.tool(
    "browser_navigate",
    "Navigate a tab to an http/https URL (plain URL string, never markdown links).",
    { url: z.string().min(1), tabId: z.number().int().optional(), ...tokenField },
    async ({ url, tabId, pairingToken }) => run("navigate", { url: normalizeBrowserUrl(url), tabId }, pairingToken),
  );

  server.tool(
    "browser_reload",
    "Reload a browser tab.",
    { tabId: z.number().int().optional(), bypassCache: z.boolean().optional(), ...tokenField },
    async ({ tabId, bypassCache, pairingToken }) => run("reload", { tabId, bypassCache }, pairingToken),
  );

  server.tool(
    "browser_go_back",
    "Go back in a tab's history.",
    { tabId: z.number().int().optional(), ...tokenField },
    async ({ tabId, pairingToken }) => run("go_back", { tabId }, pairingToken),
  );

  server.tool(
    "browser_go_forward",
    "Go forward in a tab's history.",
    { tabId: z.number().int().optional(), ...tokenField },
    async ({ tabId, pairingToken }) => run("go_forward", { tabId }, pairingToken),
  );

  server.tool(
    "browser_snapshot",
    "Capture a token-efficient snapshot of the active page: title, URL, visible interactive elements with [ref] IDs, and a text excerpt.",
    {
      tabId: z.number().int().optional(),
      maxElements: z.number().int().min(20).max(200).optional(),
      maxTextChars: z.number().int().min(500).max(12000).optional(),
      ...tokenField,
    },
    async ({ tabId, maxElements, maxTextChars, pairingToken }) =>
      run("get_page_snapshot", { tabId, maxElements, maxTextChars }, pairingToken),
  );

  server.tool(
    "browser_click",
    "Click an element by gliding the visible AI mouse cursor smoothly to it and firing a real trusted CDP mouse click (works with Copy buttons, Clipboard API, dropdowns, React portals). Ask FIRST before posting, sending messages, paying, or deleting.",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      text: z.string().optional(),
      ...tokenField,
    },
    async ({ tabId, ref, selector, text, pairingToken }) =>
      run("click", { tabId, ref, selector, text }, pairingToken),
  );

  server.tool(
    "browser_move_mouse",
    "Smoothly glide the visible animated AI mouse cursor to an element (ref/selector/text) or raw (x, y) coordinates and fire a real CDP mouseMoved event (triggers hover menus/tooltips).",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      text: z.string().optional(),
      x: z.number().optional(),
      y: z.number().optional(),
      ...tokenField,
    },
    async ({ tabId, ref, selector, text, x, y, pairingToken }) =>
      run("move_mouse", { tabId, ref, selector, text, x, y }, pairingToken),
  );

  server.tool(
    "browser_hover",
    "Move the visible AI mouse cursor over an element and hover (alias for browser_move_mouse).",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      text: z.string().optional(),
      ...tokenField,
    },
    async ({ tabId, ref, selector, text, pairingToken }) =>
      run("hover", { tabId, ref, selector, text }, pairingToken),
  );

  server.tool(
    "browser_batch",
    "Execute multiple browser actions continuously in ONE single fast MCP call (avoids repeated 'Connecting to Faber MCP' prompts and cuts latency 5x). Use this whenever doing 2+ steps (e.g., click Compose -> type To with pressEnter -> type Subject -> type Body -> snapshot). Allowed actions: click, type_text, press_key, shortcut, scroll, move_mouse, hover, copy_to_clipboard, paste_from_clipboard, get_page_snapshot, extract_text, navigate, open_tab, focus_tab, split_screen.",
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
    async ({ steps, stopOnError, pairingToken }) =>
      run("batch", { steps, stopOnError: stopOnError !== false }, pairingToken),
  );

  server.tool(
    "browser_copy",
    "Copy explicit text, an element's text/value, or the current selection directly to the system clipboard.",
    {
      tabId: z.number().int().optional(),
      text: z.string().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      ...tokenField,
    },
    async ({ tabId, text, ref, selector, pairingToken }) =>
      run("copy_to_clipboard", { tabId, text, ref, selector }, pairingToken),
  );

  server.tool(
    "browser_paste",
    "Paste the current system clipboard text into the active or target input/textarea/contenteditable element while preserving line breaks and paragraph spacing (uses synthetic paste + line-by-line fallback for rich editors like Facebook/LinkedIn/X). Returns valueAfter, expectedNewlines, actualNewlines, and formatPreserved so you MUST check that formatting looks right before posting/sending. Refuses password fields.",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      pressEnter: z.boolean().optional(),
      ...tokenField,
    },
    async ({ tabId, ref, selector, pressEnter, pairingToken }) =>
      run("paste_from_clipboard", { tabId, ref, selector, pressEnter }, pairingToken),
  );

  server.tool(
    "browser_type",
    "Type text into an input, textarea, or contenteditable element while preserving line breaks and paragraph spacing (uses synthetic paste + line-by-line fallback for rich editors like Facebook/LinkedIn/X). For email/tag/recipient chips (like Gmail To), pass pressEnter: true so the chip commits. Returns valueAfter, expectedNewlines, actualNewlines, and formatPreserved — ALWAYS inspect valueAfter (and browser_screenshot/browser_snapshot for multi-paragraph posts) to verify formatting is clean and intact before posting or sending. Refuses password fields (USER_ACTION_REQUIRED).",
    {
      text: z.string(),
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      clear: z.boolean().optional(),
      pressEnter: z.boolean().optional(),
      ...tokenField,
    },
    async ({ text, tabId, ref, selector, clear, pressEnter, pairingToken }) =>
      run("type_text", { text, tabId, ref, selector, clear, pressEnter }, pairingToken),
  );

  server.tool(
    "browser_press_key",
    "Send a real trusted CDP keyboard key or modifier shortcut (e.g. Enter, Escape, Tab, ArrowDown, Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+Z, Shift+Tab, Ctrl+Enter) with a live keycap badge near the AI cursor.",
    { key: z.string(), tabId: z.number().int().optional(), ...tokenField },
    async ({ key, tabId, pairingToken }) => run("press_key", { key, tabId }, pairingToken),
  );

  server.tool(
    "browser_shortcut",
    "Fire a keyboard shortcut combo via real trusted CDP events (e.g. Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+Z, Ctrl+Shift+Z, Ctrl+Enter, Alt+Left, Escape).",
    { shortcut: z.string(), tabId: z.number().int().optional(), ...tokenField },
    async ({ shortcut, tabId, pairingToken }) => run("shortcut", { shortcut, tabId }, pairingToken),
  );

  server.tool(
    "browser_scroll",
    "Scroll the page by pixel offsets.",
    {
      tabId: z.number().int().optional(),
      dx: z.number().optional(),
      dy: z.number().optional(),
      ...tokenField,
    },
    async ({ tabId, dx, dy, pairingToken }) => run("scroll", { tabId, dx, dy }, pairingToken),
  );

  server.tool(
    "browser_list_images",
    "List all visible images on the page (<img> PNG/JPEG/WebP/GIF/AVIF/BMP/ICO, inline <svg>, <canvas>, and CSS background-image) with [imgN] refs, dimensions, alt text, and URLs.",
    {
      tabId: z.number().int().optional(),
      maxImages: z.number().int().min(5).max(80).optional(),
      ...tokenField,
    },
    async ({ tabId, maxImages, pairingToken }) =>
      run("list_images", { tabId, maxImages }, pairingToken),
  );

  server.tool(
    "browser_read_image",
    "Read and visually inspect ANY image on the page (PNG, JPEG, WebP, GIF, AVIF, BMP, ICO, inline SVG, canvas, CSS background-image, or direct URL). Returns the actual image so you can SEE it directly.",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      url: z.string().optional(),
      ...tokenField,
    },
    async ({ tabId, ref, selector, url, pairingToken }) => {
      const tok = resolveToken(pairingToken);
      if (!tok) return errorResult(PAIRING_HINT);
      try {
        const result = (await relay.sendCommand(tok, "read_image", { tabId, ref, selector, url })) as {
          mimeType?: string;
          data?: string;
          alt?: string;
          url?: string;
          kind?: string;
          bytes?: number;
          markup?: string;
        };
        if (!result.data || !result.mimeType) return jsonResult(result);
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
        return errorResult(err);
      }
    },
  );

  server.tool(
    "browser_download",
    "Download an asset or file (image, SVG, canvas, PDF, ZIP, video, audio, or any link URL) directly to the user's Downloads folder. Pass a direct url, or an element ref/selector.",
    {
      tabId: z.number().int().optional(),
      url: z.string().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      filename: z.string().optional(),
      saveAs: z.boolean().optional(),
      ...tokenField,
    },
    async ({ tabId, url, ref, selector, filename, saveAs, pairingToken }) =>
      run("download", { tabId, url, ref, selector, filename, saveAs }, pairingToken),
  );

  server.tool(
    "browser_extract_text",
    "Extract visible text from the page or a specific CSS selector.",
    {
      tabId: z.number().int().optional(),
      selector: z.string().optional(),
      maxChars: z.number().int().min(200).max(20000).optional(),
      ...tokenField,
    },
    async ({ tabId, selector, maxChars, pairingToken }) =>
      run("extract_text", { tabId, selector, maxChars }, pairingToken),
  );

  server.tool(
    "browser_screenshot",
    "[OPT-IN ONLY: call ONLY when the user explicitly asks to screenshot their live browser tab — NEVER call for normal design/mockup/code generation.] Capture a clean screenshot of the active tab (auto-hides AI cursor/glow during capture) and return the actual image so the AI can view, analyze, or generate code/designs from it. Set download: true to also save it to the user's Downloads folder.",
    {
      tabId: z.number().int().optional(),
      format: z.enum(["jpeg", "png"]).optional(),
      quality: z.number().int().min(40).max(100).optional(),
      download: z.boolean().optional(),
      filename: z.string().optional(),
      ...tokenField,
    },
    async ({ tabId, format, quality, download, filename, pairingToken }) => {
      const tok = resolveToken(pairingToken);
      if (!tok) return errorResult(PAIRING_HINT);
      try {
        const result = (await relay.sendCommand(tok, "screenshot", { tabId, format, quality, download, filename })) as {
          tabId: number;
          url?: string;
          title?: string;
          downloaded?: boolean;
          filename?: string | null;
          dataUrl: string;
        };
        const match = /^data:(image\/[a-z]+);base64,(.+)$/.exec(result.dataUrl || "");
        if (!match) return jsonResult(result);
        const savedNote = result.downloaded && result.filename ? ` (saved as ${result.filename})` : "";
        return {
          content: [
            { type: "text" as const, text: `Screenshot of ${result.title || result.url || `tab ${result.tabId}`}${savedNote}` },
            { type: "image" as const, mimeType: match[1], data: match[2] },
          ],
        };
      } catch (err) {
        return errorResult(err);
      }
    },
  );

  server.tool(
    "browser_eval_js",
    "Evaluate JavaScript inside a tab's MAIN world. Confirm-first: MUST ask the user before calling with confirmed: true.",
    {
      code: z.string(),
      tabId: z.number().int().optional(),
      confirmed: z.boolean().optional(),
      ...tokenField,
    },
    async ({ code, tabId, confirmed, pairingToken }) =>
      run("eval_js", { code, tabId, confirmed }, pairingToken),
  );
}
