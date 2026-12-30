---
name: faber-fonts
description: Local Typography & Font Asset MCP server: scans local `.woff2`/`.ttf`/`.otf` files, flags bloated unsubsetted fonts (>100 KB), and builds clean `@font-face` rules.
---

# Faber Fonts — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-fonts/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** frontend engineers auditing local webfont payloads, eliminating CLS layout shifts, and subsetting WOFF2 font assets.
> **Live Local MCP Tools:** `fonts_scan_assets`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Project directory (`cwd`)** — pick an option or fill in: `____`
2. **Framework (Next.js `next/font` / Vite / plain CSS)** — pick an option or fill in: `____`
3. **Languages/character sets needed (Latin / Latin-Ext / CJK)** — pick an option or fill in: `____`
4. **Core Web Vitals goal (fix CLS flash or trim KB)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`fonts_scan_assets`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Scan local font weights via `fonts_scan_assets`, prefer `.woff2` only for modern web, use `font-display: swap` + metric-adjusted fallbacks
- **Audit Local Font Weights First:** Call `fonts_scan_assets` to spot legacy `.ttf`/`.otf`/`.eot` files and oversized `>100 KB` fonts
- **WOFF2 + Subsetting Only:** Ship `.woff2` variable or subsetted weights (`latin` subset cuts weight 60–80%) — drop legacy `.eot`/`.svg` fonts
- **Zero Layout Shift:** Pair `font-display: swap` with `size-adjust` fallback metrics (or `next/font`) and preload ONLY the 1–2 above-the-fold weights

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `fonts_scan_assets` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Shipping 8 separate `.ttf` static weights totaling 2.4 MB on a landing page.
- Avoid: Preloading 6 different font files (starves hero image LCP bandwidth!).
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `fonts_scan_assets`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
