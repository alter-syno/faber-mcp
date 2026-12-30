---
name: faber-ssh
description: Local SSH & Remote Diagnostics MCP server: lists `~/.ssh/config` host aliases safely and guides zero-risk remote disk/RAM/port/log checks.
---

# Faber SSH — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-ssh/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers and sysadmins safely inspecting `~/.ssh/config` hosts and running read-only remote diagnostics.
> **Live Local MCP Tools:** `ssh_list_config_hosts`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Target SSH host alias (run `ssh_list_config_hosts` first)** — pick an option or fill in: `____`
2. **Diagnostic goal (disk space / RAM / systemd service / nginx logs / port check)** — pick an option or fill in: `____`
3. **Environment (staging / production)** — pick an option or fill in: `____`
4. **Confirm read-only vs write permission** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`ssh_list_config_hosts`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** NEVER read/print private keys (`id_ed25519`, `id_rsa`, `.pem`), read-only remote checks by default, confirm-first on any remote service restart or file edit
- **Zero Private-Key Exposure:** NEVER read, echo, or log `~/.ssh/id_*`, `.pem` files, passphrases, or server `.env` secrets
- **Read-Only Diagnostics First:** Inspect with non-mutating commands (`df -h`, `free -m`, `ss -tulpn`, `journalctl -n 50`) before proposing changes
- **Confirm Remote Mutations:** Always show the exact host and command and wait for explicit confirmation before restarting services or editing remote configs

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `ssh_list_config_hosts` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Running a destructive command on a production SSH host after confusing it with staging.
- Avoid: Disabling `StrictHostKeyChecking` globally instead of verifying host fingerprints properly.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `ssh_list_config_hosts`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
