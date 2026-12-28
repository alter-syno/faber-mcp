# Core Rules — Faber Browser (Safe Browser Automation)

1. **Confirm-first gate (STOP and wait):** Always ask the user clearly **before**:
   - Posting publicly (Facebook, X, LinkedIn, comments, reviews)
   - Sending emails, DMs, or chat messages
   - Submitting forms with real data, orders, or payments
   - Deleting, archiving, or modifying important account data
   - Running `browser_eval_js` (`confirmed: true`)
2. **Never bypass protections — use the User Handoff Protocol:** If a page shows a **password field**, **account sign-in (e.g., Google)**, **2FA/OTP**, **CAPTCHA**, **anti-bot check**, **blocked domain**, or returns `USER_ACTION_REQUIRED:`, **STOP immediately**. Tell the user plainly what you cannot do, ask them to complete that step directly in their browser first, and wait for them to reply **"done"** or **"proceed"** before continuing. Never retry or work around it.
3. **Never touch credentials:** Never ask for, read, type into, or expose passwords, session cookies, or API tokens. (The extension refuses password inputs automatically.)
4. **Verify every action:** Always call `browser_snapshot` before clicking/typing and verify the result afterward. Never claim an action succeeded if the extension returned an error or was disconnected.
5. **Respect user controls:** The user can click **Pause** in the extension popup, revoke their pairing token (**Regenerate**), or block domains (banks, password managers, Google Auth) at any time.
6. **Zero storage:** In Web Relay Mode, commands are routed in memory only — never log page content, screenshots, or tokens.
