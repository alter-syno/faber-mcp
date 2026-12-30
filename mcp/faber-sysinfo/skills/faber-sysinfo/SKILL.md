---
name: faber-sysinfo
description: Local System & Dev-Runtime MCP server: reports OS, CPU/RAM, installed Node/Bun/Python/Go/Rust/Docker/Git versions, and guides safe disk-cache cleanup.
---

# Faber SysInfo — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-sysinfo/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers inspecting local CPU, RAM, OS architecture, installed dev toolchains, and bloated build caches safely.
> **Live Local MCP Tools:** `sysinfo_summary`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Diagnostic goal (runtime version check / low RAM triage / disk space hogs / CI parity)** — pick an option or fill in: `____`
2. **Target project folder (`cwd`) if auditing caches** — pick an option or fill in: `____`
3. **OS (Windows / macOS / Linux)** — pick an option or fill in: `____`
4. **Any specific runtime mismatch error?** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`sysinfo_summary`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Read-only hardware & runtime inspection via `sysinfo_summary`, confirm-first before deleting any cache folders
- **Inspect Real Environment First:** Call `sysinfo_summary` before guessing which Node, Bun, Python, Go, Cargo, or Docker version is active on PATH
- **Safe Cache Triage:** Target disposable caches (`node_modules`, `.next`, `target`, `__pycache__`, Docker build cache) with dry-run size previews BEFORE deleting
- **Pin Versions Per Repo:** Recommend `.nvmrc` / `.node-version` / `rust-toolchain.toml` / `.python-version` so teammates don't hit 'works on my machine' drift

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `sysinfo_summary` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Deleting global package caches or Docker volumes without confirming whether local databases live inside them.
- Avoid: Assuming `python` points to Python 3.12 without checking `sysinfo_summary`.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `sysinfo_summary`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
