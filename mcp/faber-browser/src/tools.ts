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

export function registerBrowserTools(server: McpServer, relay: BrowserRelay, fixedToken?: string): void {
  const resolveToken = (override?: string) => (fixedToken || override || "").trim();

  async function run(action: string, params: Record<string, unknown>, tokenOverride?: string) {
    try {
      const result = await relay.sendCommand(resolveToken(tokenOverride), action, params);
      return jsonResult(result);
    } catch (err) {
      return errorResult(err);
    }
  }

  server.tool(
    "browser_status",
    "Check whether the Faber Browser Chromium extension is connected for this pairing token.",
    {},
    async () => {
      const tok = resolveToken();
      return jsonResult({
        connected: tok ? relay.isConnected(tok) : false,
        note: tok
          ? undefined
          : "No pairing token configured. Pass ?token=<PAIRING_CODE> on the MCP URL or set FABER_BROWSER_TOKEN.",
      });
    },
  );

  server.tool(
    "browser_list_tabs",
    "List all open browser tabs (id, title, url, active, blocked).",
    {},
    async () => run("list_tabs", {}),
  );

  server.tool(
    "browser_open_tab",
    "Open a new browser tab at the given URL.",
    { url: z.string().url(), active: z.boolean().optional() },
    async ({ url, active }) => run("open_tab", { url, active }),
  );

  server.tool(
    "browser_close_tab",
    "Close a browser tab by tabId (or the active tab if omitted).",
    { tabId: z.number().int().optional() },
    async ({ tabId }) => run("close_tab", { tabId }),
  );

  server.tool(
    "browser_focus_tab",
    "Focus/switch to a browser tab by tabId.",
    { tabId: z.number().int() },
    async ({ tabId }) => run("focus_tab", { tabId }),
  );

  server.tool(
    "browser_navigate",
    "Navigate a tab to an http/https URL.",
    { url: z.string().url(), tabId: z.number().int().optional() },
    async ({ url, tabId }) => run("navigate", { url, tabId }),
  );

  server.tool(
    "browser_reload",
    "Reload a browser tab.",
    { tabId: z.number().int().optional(), bypassCache: z.boolean().optional() },
    async ({ tabId, bypassCache }) => run("reload", { tabId, bypassCache }),
  );

  server.tool(
    "browser_go_back",
    "Go back in a tab's history.",
    { tabId: z.number().int().optional() },
    async ({ tabId }) => run("go_back", { tabId }),
  );

  server.tool(
    "browser_go_forward",
    "Go forward in a tab's history.",
    { tabId: z.number().int().optional() },
    async ({ tabId }) => run("go_forward", { tabId }),
  );

  server.tool(
    "browser_snapshot",
    "Capture a token-efficient snapshot of the active page: title, URL, visible interactive elements with [ref] IDs, and a text excerpt.",
    {
      tabId: z.number().int().optional(),
      maxElements: z.number().int().min(20).max(200).optional(),
      maxTextChars: z.number().int().min(500).max(12000).optional(),
    },
    async ({ tabId, maxElements, maxTextChars }) =>
      run("get_page_snapshot", { tabId, maxElements, maxTextChars }),
  );

  server.tool(
    "browser_click",
    "Click an element by ref (from browser_snapshot), CSS selector, or visible button/link text. Ask the user FIRST before posting publicly, sending messages, submitting payments, or deleting items.",
    {
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      text: z.string().optional(),
    },
    async ({ tabId, ref, selector, text }) => run("click", { tabId, ref, selector, text }),
  );

  server.tool(
    "browser_type",
    "Type text into an input, textarea, or contenteditable element. Refuses password fields (USER_ACTION_REQUIRED): if blocked, tell the user to complete it in their browser first and reply 'done' or 'proceed' to continue.",
    {
      text: z.string(),
      tabId: z.number().int().optional(),
      ref: z.string().optional(),
      selector: z.string().optional(),
      clear: z.boolean().optional(),
      pressEnter: z.boolean().optional(),
    },
    async ({ text, tabId, ref, selector, clear, pressEnter }) =>
      run("type_text", { text, tabId, ref, selector, clear, pressEnter }),
  );

  server.tool(
    "browser_press_key",
    "Send a keyboard key event (e.g. Enter, Escape, Tab, ArrowDown) to the active element.",
    { key: z.string(), tabId: z.number().int().optional() },
    async ({ key, tabId }) => run("press_key", { key, tabId }),
  );

  server.tool(
    "browser_scroll",
    "Scroll the page by pixel offsets.",
    {
      tabId: z.number().int().optional(),
      dx: z.number().optional(),
      dy: z.number().optional(),
    },
    async ({ tabId, dx, dy }) => run("scroll", { tabId, dx, dy }),
  );

  server.tool(
    "browser_extract_text",
    "Extract visible text from the page or a specific CSS selector.",
    {
      tabId: z.number().int().optional(),
      selector: z.string().optional(),
      maxChars: z.number().int().min(200).max(20000).optional(),
    },
    async ({ tabId, selector, maxChars }) => run("extract_text", { tabId, selector, maxChars }),
  );

  server.tool(
    "browser_screenshot",
    "Capture a visible screenshot of the active tab.",
    {
      tabId: z.number().int().optional(),
      format: z.enum(["jpeg", "png"]).optional(),
    },
    async ({ tabId, format }) => {
      try {
        const result = (await relay.sendCommand(resolveToken(), "screenshot", { tabId, format })) as {
          tabId: number;
          url?: string;
          title?: string;
          dataUrl: string;
        };
        const match = /^data:(image\/[a-z]+);base64,(.+)$/.exec(result.dataUrl || "");
        if (!match) return jsonResult(result);
        return {
          content: [
            { type: "text" as const, text: `Screenshot of ${result.title || result.url || `tab ${result.tabId}`}` },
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
    },
    async ({ code, tabId, confirmed }) => run("eval_js", { code, tabId, confirmed }),
  );
}
