---
name: faber-scaffold
description: Local Project Hygiene & Blueprint MCP server: audits missing `README`, `LICENSE`, `.gitignore`, `.editorconfig`, `.env.example`, and CI files cleanly.
---

# Faber Scaffold — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-scaffold/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** engineers auditing repository hygiene, onboarding ergonomics, and clean folder blueprints for new or existing projects.
> **Live Local MCP Tools:** `scaffold_audit_hygiene`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Target project root (`cwd`)** — pick an option or fill in: `____`
2. **Project type (web app / CLI / npm library / monorepo / open-source)** — pick an option or fill in: `____`
3. **Missing hygiene files you want added** — pick an option or fill in: `____`
4. **Preferred license (MIT / Apache-2.0 / proprietary)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`scaffold_audit_hygiene`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Audit existing root files via `scaffold_audit_hygiene`, respect project conventions, never overwrite existing configs without confirmation
- **Audit Before Creating:** Call `scaffold_audit_hygiene` to see exactly which standard files are present vs missing
- **High-Signal Minimalism:** Add only files the repo genuinely uses (`.gitignore`, `.editorconfig`, `.env.example`, `LICENSE`, crisp `README.md`) — zero bloat
- **Never Clobber Existing Configs:** Preview every proposed new file before writing and never overwrite customized configs without explicit confirmation

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `scaffold_audit_hygiene` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Scaffolding 15 unused enterprise boilerplate files (`CODEOWNERS`, 6 issue templates) on a solo weekend repo.
- Avoid: Forgetting `.env` in `.gitignore` when initializing a new project.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `scaffold_audit_hygiene`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
