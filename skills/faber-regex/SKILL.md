---
name: faber-regex
description: Local Live Regex & Log-Pattern MCP server: tests regexes on real local files/samples with capture groups, flags ReDoS risks, and previews safe replacements.
---

# Faber Regex — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-regex/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** engineers testing regular expressions against real local log/code samples, inspecting capture groups, and preventing ReDoS.
> **Live Local MCP Tools:** `regex_test_sample`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Regex pattern & flags (or plain-English goal to build one)** — pick an option or fill in: `____`
2. **Sample text or local file path to test against** — pick an option or fill in: `____`
3. **Target engine (JS/TS / Python / PCRE / Go RE2 / Rust)** — pick an option or fill in: `____`
4. **Must-match AND must-NOT-match edge cases** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`regex_test_sample`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Live local testing via `regex_test_sample`, mandatory ReDoS nested-quantifier audit, zero blind regex-replace mutations
- **Test Against Real Samples First:** Always run `regex_test_sample` with both positive AND negative edge cases before embedding a regex in production code
- **Zero ReDoS Catastrophic Backtracking:** Reject nested quantifiers like `(a+)+` or `(\w+\s?)*` on untrusted user input — use possessive/atomic patterns or linear-time parsers
- **Don't Parse Nested HTML/JSON With Regex:** Use a real DOM/JSON/AST parser instead of brittle regexes for nested markup

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `regex_test_sample` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Shipping an untested regex with `(.*)+` that freezes a Node.js event loop on a 40-char malicious string.
- Avoid: Forgetting multiline (`m`) vs dotAll (`s`) or Unicode (`u`) flags across JS/Python/Go.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `regex_test_sample`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
