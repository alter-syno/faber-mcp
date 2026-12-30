---
name: faber-backup
description: Local Project Snapshot & Checksum MCP server: computes SHA-256 file manifests, detects silent drift, and plans clean 3-2-1 backups before risky refactors.
---

# Faber Backup — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-backup/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers taking fast SHA-256 integrity snapshots and clean exclude-aware project backups before major refactors or migrations.
> **Live Local MCP Tools:** `backup_hash_manifest`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local folder to snapshot (`cwd`)** — pick an option or fill in: `____`
2. **Goal (SHA-256 manifest before refactor / clean zip archive / verify backup integrity)** — pick an option or fill in: `____`
3. **Files/folders to exclude (`node_modules`, `.env`, `dist`)** — pick an option or fill in: `____`
4. **Destination storage (local drive / external USB / encrypted cloud)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`backup_hash_manifest`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Compute SHA-256 manifests via `backup_hash_manifest`, always exclude `node_modules`/`.git`/`.env` secrets from shared archives, confirm before overwriting/restoring
- **Hash Before Mutating:** Run `backup_hash_manifest` before large automated codemods or migrations so you can prove exactly which files changed
- **Exclude Secrets & Bloat:** Exclude `node_modules/`, `.git/`, `dist/`, and NEVER include raw `.env` secrets in unencrypted shared archives
- **Test Restore Honestly:** An untested backup is a hope, not a backup — verify archive extraction and checksum match on a sample file

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `backup_hash_manifest` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Zipping a 2 GB `node_modules/` folder and wondering why the backup takes 15 minutes.
- Avoid: Storing the only backup copy on the exact same failing laptop SSD.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `backup_hash_manifest`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
