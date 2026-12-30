---
name: faber-mock
description: Local Mock API & Webhook Replay MCP server: discovers local OpenAPI/JSON specs, designs deterministic mock servers, and tests error/timeout resilience offline.
---

# Faber Mock — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-mock/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** frontend and backend developers spinning up realistic local mock APIs, webhook replays, and error-state simulations.
> **Live Local MCP Tools:** `mock_scan_specs`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Project directory (`cwd`) or OpenAPI/JSON spec path** — pick an option or fill in: `____`
2. **Endpoints & HTTP methods to mock** — pick an option or fill in: `____`
3. **Failure scenarios needed (401, 429, 500, slow 3s response, empty list)** — pick an option or fill in: `____`
4. **Preferred local mock port (e.g. 4010)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`mock_scan_specs`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Schema-driven mocks (`mock_scan_specs`), cover 200/400/401/429/500/timeout states, zero hardcoded production secrets in fixtures
- **Schema-First Mocks:** Scan existing OpenAPI/JSON specs via `mock_scan_specs` so mock payloads stay 100% aligned with real API contracts
- **Test Unhappy Paths:** Include realistic empty states, validation 422s, rate-limit 429s, 500s, and network timeouts — not just happy-path 200s
- **Zero Real PII:** Use clearly fake synthetic data (`test@example.com`, `000-0100`) in every local mock fixture

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `mock_scan_specs` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Hardcoding a mock that drifts from the real backend response shape and hides production crashes.
- Avoid: Accidentally committing real production webhook payloads with live customer emails or tokens.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `mock_scan_specs`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
