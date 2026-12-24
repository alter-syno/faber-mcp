---
name: anti-slop
description: Scans a codebase for AI-generated slop across code, functions, UI/design, and production hygiene, presents a structured audit report, and asks the user before fixing anything. Use when the user types /anti-slop or wants to clean up AI-generated code or UI.
---

<img src="./logo.svg" alt="anti-slop logo" width="36" height="36" />

# Anti-Slop

Audit the workspace for **AI-generated slop** in code, functions, and UI designâ€”then **report findings first and ask before fixing**.

## 1. Scan Scope (Read-Only First)
Inspect the codebase (see `references/SlopChecklist.md`) across three categories:

1. **Code & Functions Slop**
   - `TODO` / `FIXME` / `placeholder` / `coming soon` / stubbed functions
   - Fake or hardcoded mock arrays presented as real API/database data
   - Over-abstracted 1-line wrapper functions, unused exports, dead files, or duplicated logic
   - Swallowed `catch` blocks (`catch (e) {}`), silent failures, or generic `Something went wrong` without context
   - Unverified/hallucinated package APIs, `any` type escapes, or bloated comments explaining obvious lines (`// increment i`)

2. **UI & Design Slop**
   - Generic template layouts: excessive neon gradients, heavy glassmorphism/glows, emoji-stuffed headings, or identical 3-card feature grids
   - Non-functional buttons/links (`onClick={() => {}}`, `href="#"`)
   - Missing loading skeletons, missing empty states, missing error states, or missing confirmation dialogs on destructive actions
   - Broken responsiveness at `360px`, `768px`, or `1440px`, or poor text contrast

3. **Security & Production Hygiene**
   - Hardcoded secrets, tokens, or environment URLs
   - Missing server-side input validation or missing ownership/auth checks

## 2. Report Findings Clearly
Present a concise, grouped audit report:
- File path + line range
- Category (`Code`, `UI/Design`, `Security`) and severity (`Critical`, `High`, `Medium`, `Low`)
- Exact issue and proposed clean fix

## 3. Ask Before Fixing (Mandatory)
**Do NOT edit any files during the scan.** After presenting the report, ask the user:
- Fix **all** reported issues?
- Fix **selected** items only (by number/category)?
- Or **stop** here with the report only?

Wait for the user's explicit decision before making any changes. After fixing approved items, run format, lint, type-check, and build/tests to verify.
## Companion MCP Tools (`faber-anti-slop`)
When the `faber-anti-slop` MCP server is available, run it first instead of manually grepping:
- `scan_slop` — scan a directory for `TODO`/`FIXME`, `console.log`, empty catch blocks, placeholder copy, `: any`, `@ts-ignore`, and oversized files (>500 lines). Present findings and ask before editing.
