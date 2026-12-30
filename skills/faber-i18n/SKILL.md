---
name: faber-i18n
description: Local Translation Key Auditor MCP server: compares `locales/*.json` against your base locale to catch missing keys, dead keys, and placeholder bugs offline.
---

# Faber i18n — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-i18n/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** frontend and mobile developers auditing local JSON translation files for missing keys, extra keys, and broken ICU/placeholder variables.
> **Live Local MCP Tools:** `i18n_audit_locales`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Locales directory path (e.g. `src/locales`)** — pick an option or fill in: `____`
2. **Base locale filename (default `en.json`)** — pick an option or fill in: `____`
3. **i18n library (next-intl / i18next / vue-i18n / FormatJS)** — pick an option or fill in: `____`
4. **Target languages (incl. any RTL like Arabic/Hebrew)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`i18n_audit_locales`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Run `i18n_audit_locales` before editing, preserve exact `{variable}` placeholders and ICU plural syntax, verify RTL/text-expansion layout safety
- **Audit Against Base Locale:** Call `i18n_audit_locales` to get exact missing/extra key counts across every locale file
- **Placeholder Parity:** Verify every `{name}`, `{{count}}`, or `%s` variable in the base string exists identically in every translated string
- **Never Concatenate Fragments:** Translate full sentences with placeholders — word order and grammatical gender vary wildly across languages

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `i18n_audit_locales` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Translating `{count} items` by hardcoding singular/plural in English instead of ICU plural rules.
- Avoid: Leaving untranslated English fallback keys silently shipping in production builds.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `i18n_audit_locales`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
