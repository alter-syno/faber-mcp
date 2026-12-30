---
name: faber-diff
description: Local Config & JSON Diff MCP server: structurally compares two local JSON configs (added, removed, changed keys) while masking secret values automatically.
---

# Faber Diff — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-diff/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers comparing local JSON/config files across dev, staging, and production templates while automatically masking secret keys.
> **Live Local MCP Tools:** `diff_json_keys`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Paths of `fileA` and `fileB` to compare** — pick an option or fill in: `____`
2. **Purpose (dev vs prod config drift / package.json comparison / schema check)** — pick an option or fill in: `____`
3. **Keys intentionally expected to differ** — pick an option or fill in: `____`
4. **Output format (table / migration checklist)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`diff_json_keys`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Structural key diffing via `diff_json_keys`, automatic secret-value masking (`***MASKED***`), zero raw credential echo
- **Structural Diff Over Raw Line Diff:** Call `diff_json_keys` to ignore harmless key-order or whitespace differences and surface true added/removed/changed keys
- **Automatic Secret Masking:** Secret-like keys (`token`, `secret`, `password`, `apiKey`, `auth`) are masked automatically — never print raw values in chat
- **Classify Risk:** Flag missing required keys and type changes (`string` vs `number`/`boolean`) as high-risk deploy blockers

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `diff_json_keys` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Diffing two minified or reordered JSON files with plain line-diff and missing a critical deleted key.
- Avoid: Pasting raw production JSON configs containing API secrets into a shared chat.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `diff_json_keys`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
