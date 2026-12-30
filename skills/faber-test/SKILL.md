---
name: faber-test
description: Local Test Runner & Coverage MCP server: auto-detects Vitest/Jest/Pytest/Go/Cargo/Playwright, locates test files, triages failing assertions, and eliminates flaky tests.
---

# Faber Test — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-test/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers running local unit, integration, and E2E test suites fast across Vitest, Jest, Playwright, Pytest, Go, and Cargo.
> **Live Local MCP Tools:** `test_detect_runner`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local repo directory (`cwd`)** — pick an option or fill in: `____`
2. **Scope (single failing test / changed files / full suite / coverage gaps)** — pick an option or fill in: `____`
3. **Test type (unit / integration / E2E)** — pick an option or fill in: `____`
4. **Current error or flaky symptom** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`test_detect_runner`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Auto-detect runner via `test_detect_runner`, targeted single-file test execution before full suite, deterministic fixtures, zero flaky sleeps
- **Discover First:** Run `test_detect_runner` to identify the exact test runner and file layout before guessing CLI flags
- **Fast Feedback Loop:** Run the single failing test file/case first (`vitest run path`, `pytest -k name`, `go test -run Name`) before running the whole suite
- **Kill Flakiness at Root:** Replace arbitrary `sleep(2000)` waits with deterministic assertions, isolated test DBs/temp dirs, and fixed clocks

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `test_detect_runner` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Running a 10-minute E2E suite on every 1-line edit instead of targeting the failing spec.
- Avoid: Silencing a failing test by loosening the assertion instead of fixing the underlying bug.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `test_detect_runner`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
