---
name: faber-browser
description: Controls your real Chromium browser (tabs, reading DOM snapshots, clicking, typing, scrolling, screenshots, text extraction) in Local Mode (127.0.0.1) or Web Relay Mode (wss://) using the custom Faber Browser MV3 extension.
---

# Faber Browser

Read `references/rules.md` first. Use the connected `faber-browser` MCP tools to inspect and interact with the user's real browser tabs safely.

## Strict Opt-In Rule (Never Trigger Unprompted)
- **NEVER call `browser_*` tools (including `browser_status`) and NEVER ask for a Faber Browser pairing token** unless the user **explicitly** asks to open, control, click, type in, read, or screenshot a live website/tab in their browser.
- For normal creative, 3D/mockup, design, coding, writing, or non-browser skill requests, ignore Faber Browser completely and answer directly (or load the matching skill via `search_skills` / `get_skill`).

## Quick Setup (One-Time MCP URL)
- **Install the extension (Chrome / Edge / Brave / Arc / Vivaldi):** open `chrome://extensions` → enable **Developer mode** → click **Load unpacked** → select `mcp/faber-browser/extension/`.
- **Web Relay Mode (Claude Web / ChatGPT Web / Gemini Web):** add the **permanent MCP URL** once: `https://fabermcp.vercel.app/mcp` (all-in-one hub) or `https://fabermcp.vercel.app/mcp/faber-browser` (isolated). Switch the extension to **Web Relay (wss://)** and click **Connect**. When you regenerate your Pairing Token, just paste the new token into chat — **no need to recreate the MCP connector**.
- **Local Mode (IDEs / CLIs):** keep **Local (127.0.0.1)** selected, copy the Pairing Token, set `FABER_BROWSER_TOKEN`, and click **Connect**.

## Permission Policy (Ask Once to Allow All, Gate Critical Actions)
1. **Before starting a multi-step browser task**, ask the user **ONCE** using interactive choices (when supported by the AI app):
   - **Allow all routine actions for this task** (recommended)
   - **Always allow routine browser actions**
   - **Ask before every step**
2. Once the user allows routine actions, **execute them continuously without interrupting on every step** (`open_tab`, `navigate`, `split_screen`, `snapshot`, non-destructive `click`, drafting `type_text`, `scroll`, `screenshot`, `list_images`, `read_image`, `download`, `copy`/`paste`). Use `browser_batch` for 2+ sequential steps.
3. **Critical-Task Gate (ALWAYS confirm even when "Allow always" is active):** ALWAYS pause and ask explicit confirmation right before executing any **irreversible or external** action — e.g. **sending an email/DM after drafting and verifying all fields**, posting publicly, submitting payments/orders, deleting items/accounts, changing security settings, or running `browser_eval_js` (`confirmed: true`).

## Standard Action Loop (Fast & Continuous)
1. If a tool returns `PAIRING_TOKEN_REQUIRED`, ask the user for their **Pairing Token** from the Faber Browser extension popup once, then reuse it across calls.
2. **Use `browser_batch` for 2+ sequential steps** (cuts `"Connecting to Faber MCP"` prompts and speeds up tasks 5×). Do NOT ask unnecessary questions between safe intermediate steps — execute the whole flow continuously, ending with `get_page_snapshot` to verify every field stuck.
3. Call `browser_split_screen(enabled: true, tabId)` when working on a website alongside the AI chat tab so the user can watch live.
4. For email/tag/recipient chips (like Gmail `To`), pass `pressEnter: true` inside `type_text`.
5. **Refresh stuck/loading pages first:** If a tab is still loading or stuck loading, refresh it first (`browser_reload`) and wait until it finishes loading before snapshotting, clicking, or typing. (The extension also automatically waits for loading tabs and refreshes once if stuck.)
6. Only pause for explicit confirmation before **irreversible** actions (clicking `Send` on an email, posting publicly, submitting payments/orders, deleting items, or calling `browser_eval_js`).
7. **Verify-Before-Done & Check Paragraph Formatting:** After typing or pasting multi-line text / paragraphs (e.g., Facebook, LinkedIn, X, Gmail), **ALWAYS inspect `valueAfter`, `expectedNewlines`/`actualNewlines`, and `formatPreserved`** — and take a `browser_screenshot` or `browser_snapshot` for rich editors — to make sure paragraph breaks, blank lines, and numbered/bulleted lists are cleanly formatted and NOT jammed into one block. If `formatPreserved` is `false` or spacing looks wrong, fix it and re-verify before asking to post or claiming done!
## User Handoff Protocol (When You Cannot Do a Step)
If you hit a **password field**, **Google/account sign-in** (`accounts.google.com`), **2FA/OTP prompt**, **CAPTCHA/anti-bot check**, **blocked domain**, **native browser/OS dialog**, or any `USER_ACTION_REQUIRED:` error:
1. **STOP immediately** — do not retry, work around, or guess credentials.
2. **Tell the user clearly:**
   - What step you cannot do and why (e.g., *"I can't enter your Google password or complete 2FA for security reasons."*).
   - What they should do directly in their browser tab.
   - Ask them to reply **"done"** or **"proceed"** when finished so you can re-snapshot and continue the task.
3. Wait for their reply before calling the next browser tool.
