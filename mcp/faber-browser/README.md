<p align="center">
  <img src="./icons/logo.svg" alt="Faber Browser logo" width="56" height="56" />
</p>

# Faber Browser

Dual-mode (**Local stdio** + **Web Relay `wss://`**) browser controller MCP server paired with the custom **Faber Browser Chromium Manifest V3 extension** (`./extension/`).

Works with **Chrome, Edge, Brave, Arc, Opera, and Vivaldi** — and supports **local IDEs/CLIs** (Antigravity, Claude Code/Desktop, Cursor, Windsurf, Zed, Codex, Gemini CLI) **and web AI chats** (Claude Web, ChatGPT Web, Gemini Web).

## 1. Load the Extension (1 minute)
1. Open `chrome://extensions` (or `edge://extensions` / `brave://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select `mcp/faber-browser/extension/`.
4. Pin **Faber Browser** to your toolbar.

## 2. Choose Your Mode

### Local Mode (Safest — IDEs & CLIs)
1. In the extension popup, select **Local (`127.0.0.1`)**.
2. Copy your **Pairing Token** and set `FABER_BROWSER_TOKEN` in your MCP config:
```json
{
  "mcpServers": {
    "faber-browser": {
      "command": "node",
      "args": ["C:/path/to/faber-mcp/mcp/faber-browser/dist/index.js", "--mode=stdio"],
      "env": {
        "FABER_BROWSER_TOKEN": "<YOUR_PAIRING_TOKEN>",
        "FABER_BROWSER_PORT": "43110"
      }
    }
  }
}
```
3. Click **Connect** in the extension popup.

### Web Relay Mode (Claude Web / ChatGPT Web / Gemini Web)
1. In the extension popup, select **Web Relay (`wss://`)** (`wss://fabermcp-jqic.onrender.com/ws/browser` by default, or your own self-hosted URL from `npm run start:http`).
2. Click **Connect**.
3. Click **Copy Web MCP URL** and paste it as a custom MCP connector in Claude Web, ChatGPT Web, or Gemini Web.

## Reliability & Formatting Safeguards
- **Format-preserving multi-line typing & pasting:** On rich `contenteditable` editors (Facebook/Lexical, X/Draft.js, LinkedIn, Gmail, Notion, ProseMirror, Slate), `browser_type` and `browser_paste` clear via `Selection` + `execCommand("delete")`, send a synthetic `ClipboardEvent("paste")` with `DataTransfer`, and fall back to line-by-line paragraph/line-break insertion instead of flattening newlines.
- **Paragraph format verification:** Both `browser_type` and `browser_paste` return `valueAfter`, `expectedNewlines`, `actualNewlines`, `expectedLines`, `actualLines`, `formatPreserved`, and `formatWarning` (if breaks were lost) so the AI checks formatting before posting or sending.
- **Auto-wait & refresh on stuck loading tabs:** Before reading or interacting with a tab still in `status === "loading"`, the extension waits briefly and refreshes the page once (`chrome.tabs.reload`) if it stays stuck loading. `navigate` and `reload` also wait for load completion before returning.

## Security Guardrails
- **Pairing token** required on every WebSocket upgrade and MCP command (click **Regenerate** to revoke immediately).
- **Zero storage relay** — commands forward strictly in memory; no screenshots, DOM, typed text, or tokens are logged or persisted.
- **1-click Pause** toggle in the popup + live floating indicator on the controlled tab.
- **Domain blocklist** (banks, PayPal, password managers, Google Auth blocked by default; editable).
- **Password inputs refused automatically** + confirm-first gate for `browser_eval_js` and risky actions.
