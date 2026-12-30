---
name: faber-ast
description: Local Codebase AST & Dead-Code MCP server: scans TS/JS/Python/Go/Rust files for size hotspots, export counts, circular dependencies, and refactor plans.
---

# Faber AST — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-ast/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** engineers auditing local codebases for oversized god-files, unused exports, circular imports, and safe refactoring boundaries.
> **Live Local MCP Tools:** `ast_scan_files`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local repository directory (`cwd`)** — pick an option or fill in: `____`
2. **Audit target (god-files / unused exports / circular imports / refactor map)** — pick an option or fill in: `____`
3. **Primary languages (TS/JS / Python / Go / Rust)** — pick an option or fill in: `____`
4. **Any dynamic plugin entry points to preserve?** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`ast_scan_files`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Scan codebase metrics via `ast_scan_files`, verify dynamic imports/entry points before deleting dead code, confirm before multi-file refactors
- **Measure Hotspots First:** Call `ast_scan_files` to rank the largest files and highest export density objectively
- **Verify Dynamic Callers:** Before flagging an export as dead, check Next.js route conventions (`page.tsx`, `route.ts`), CLI bins, and reflection/dynamic imports
- **Incremental Splits:** Split god-files along cohesive domain boundaries with tests passing after each extraction

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `ast_scan_files` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Deleting framework-invoked exports (`GET`, `POST`, `metadata`, `default`) because static grep saw zero explicit imports.
- Avoid: Breaking circular imports by dumping everything into one giant `utils.ts` barrel file.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `ast_scan_files`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
