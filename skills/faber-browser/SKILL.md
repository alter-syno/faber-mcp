---
name: faber-browser
description: Controls your real Chromium browser (tabs, reading DOM snapshots, clicking, typing, scrolling, screenshots, text extraction) in Local Mode (127.0.0.1) or Web Relay Mode (wss://) using the custom Faber Browser MV3 extension.
---

# Faber Browser

Read `references/rules.md` first. Use the connected `faber-browser` MCP tools to inspect and interact with the user's real browser tabs safely.

## Quick Setup
- **Install the extension (Chrome / Edge / Brave / Arc / Vivaldi):** open `chrome://extensions` → enable **Developer mode** → click **Load unpacked** → select `mcp/faber-browser/extension/`.
- **Local Mode (IDEs / CLIs):** keep **Local (127.0.0.1)** selected, copy the Pairing Token, set `FABER_BROWSER_TOKEN`, and click **Connect**.
- **Web Relay Mode (Claude Web / ChatGPT Web / Gemini Web):** switch to **Web Relay (wss://)**, click **Connect**, then click **Copy Web MCP URL** and paste it as a custom MCP connector in your web AI app.

## Standard Action Loop
1. Call `browser_status` first if unsure whether the extension is connected.
2. Call `browser_list_tabs` or `browser_snapshot` **before** clicking or typing so you always target accurate `[ref]` IDs from the current DOM.
3. For risky/public actions (posting on social media, sending messages, submitting payments/orders, deleting items, or calling `browser_eval_js`), **STOP and ask the user for explicit confirmation first**.
4. After each action, re-snapshot or call `browser_screenshot` to verify the real page state before claiming success.
5. Never solve or bypass CAPTCHAs or anti-bot checks — pause and ask the user to complete them manually in their browser.
