---
name: faber-cron
description: Local Scheduler & Background Jobs MCP server: discovers local/project cron configs, troubleshoots missed runs, and enforces overlap locks & log rotation.
---

# Faber Cron — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-cron/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers inspecting and debugging local scheduled tasks across Windows Task Scheduler, macOS launchd, Linux systemd timers, and project crons.
> **Live Local MCP Tools:** `cron_detect_configs`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **OS / platform (Windows Task Scheduler / macOS launchd / Linux cron-systemd / Vercel / GitHub Actions)** — pick an option or fill in: `____`
2. **Project directory (`cwd`)** — pick an option or fill in: `____`
3. **Issue (job not firing / wrong timezone / overlapping runs / missing env vars)** — pick an option or fill in: `____`
4. **Expected schedule** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`cron_detect_configs`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Discover schedules via `cron_detect_configs`, verify exact timezone (UTC vs local DST), ensure idempotency & lockfiles against overlapping runs
- **Detect Existing Schedules:** Call `cron_detect_configs` to inspect project/CI schedules before adding duplicate timers
- **Explicit PATH & Timezone:** Cron/systemd/Task Scheduler run with minimal `PATH` and often UTC — always specify absolute binary paths, working dir, and explicit timezone
- **Overlap Protection:** Guard long-running jobs with `flock`/lockfile and idempotent writes so slow runs never collide

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `cron_detect_configs` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Assuming interactive shell `PATH`/nvm/pyenv variables exist inside cron or Task Scheduler.
- Avoid: Forgetting DST shifts on local-time crons (use UTC for critical billing/backup jobs).
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `cron_detect_configs`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
