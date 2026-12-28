---
name: faber-browser
description: Controls your real Chromium browser (tabs, reading DOM snapshots, clicking, typing, scrolling, screenshots, text extraction) in Local Mode (127.0.0.1) or Web Relay Mode (wss://) using the custom Faber Browser MV3 extension.
---

# Faber Browser

Read `references/rules.md` first. Use the connected `faber-browser` MCP tools to inspect and interact with the user's real browser tabs safely.

## Quick Setup (One-Time MCP URL)
- **Install the extension (Chrome / Edge / Brave / Arc / Vivaldi):** open `chrome://extensions` → enable **Developer mode** → click **Load unpacked** → select `mcp/faber-browser/extension/`.
- **Web Relay Mode (Claude Web / ChatGPT Web / Gemini Web):** add the **permanent MCP URL** once: `https://fabermcp.vercel.app/mcp` (all-in-one hub) or `https://fabermcp.vercel.app/mcp/faber-browser` (isolated). Switch the extension to **Web Relay (wss://)** and click **Connect**. When you regenerate your Pairing Token, just paste the new token into chat — **no need to recreate the MCP connector**.
- **Local Mode (IDEs / CLIs):** keep **Local (127.0.0.1)** selected, copy the Pairing Token, set `FABER_BROWSER_TOKEN`, and click **Connect**.

## Standard Action Loop
1. If a tool returns `PAIRING_TOKEN_REQUIRED`, ask the user to paste their **Pairing Token** from the Faber Browser extension popup into chat, then pass it via `pairingToken` on every `browser_*` call.
2. Call `browser_split_screen(enabled: true, tabId)` when working on a website alongside the AI chat tab so the user can watch the AI chat (left) and target site (right) side by side. Pass `enabled: false` to merge tabs back when done.
3. Call `browser_list_tabs` or `browser_snapshot` **before** clicking or typing so you target exact `[ref]` IDs.
4. `browser_click` uses **real trusted CDP mouse clicks** (works with Copy buttons, Clipboard API, dropdowns, React portals). For direct clipboard actions, use `browser_copy` and `browser_paste`.
5. For risky/public actions (posting on social media, sending messages, submitting payments/orders, deleting items, or calling `browser_eval_js`), **STOP and ask the user for explicit confirmation first**.
6. **MANDATORY Verify-Before-Done Scan:** After completing ANY multi-field task (email draft, form fill, post, checkout, settings change), **ALWAYS call `browser_screenshot` or `browser_snapshot`** to scan the actual page and confirm EVERY field (e.g., Gmail `To` recipient chip, `Subject`, `Body`) is actually filled and committed. For chip/tag inputs like Gmail `To`, pass `pressEnter: true` on `browser_type` so the recipient becomes a real chip. If anything is missing or blank, fix it first and re-scan before telling the user it is ready!
## User Handoff Protocol (When You Cannot Do a Step)
If you hit a **password field**, **Google/account sign-in** (`accounts.google.com`), **2FA/OTP prompt**, **CAPTCHA/anti-bot check**, **blocked domain**, **native browser/OS dialog**, or any `USER_ACTION_REQUIRED:` error:
1. **STOP immediately** — do not retry, work around, or guess credentials.
2. **Tell the user clearly:**
   - What step you cannot do and why (e.g., *"I can't enter your Google password or complete 2FA for security reasons."*).
   - What they should do directly in their browser tab.
   - Ask them to reply **"done"** or **"proceed"** when finished so you can re-snapshot and continue the task.
3. Wait for their reply before calling the next browser tool.
