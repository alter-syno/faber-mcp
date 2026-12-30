---
name: faber-git
description: Local Git & Worktree MCP server: branch/status/diff summaries, stash inspection, conflict triage, hunk staging workflows, and safe commit/PR prep.
---

# Faber Git — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-git/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers running safe local Git inspection, branch/stash hygiene, conflict resolution, and commit prep via local MCP tools.
> **Live Local MCP Tools:** `git_status_summary`, `git_diff_stat`, `git_branch_list`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Target local repo path (`cwd`)** — pick an option or fill in: `____`
2. **Task (status/diff review / branch cleanup / merge conflict / stash / PR prep)** — pick an option or fill in: `____`
3. **Protected branches (`main`, `release`)** — pick an option or fill in: `____`
4. **Any files that must stay unstaged?** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`git_status_summary`, `git_diff_stat`, `git_branch_list`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Read-only by default (`git_status_summary`, `git_diff_stat`, `git_branch_list`), strict confirm-first on destructive history ops (`reset --hard`, `push --force`, `clean -fd`), Conventional Commits
- **Inspect Before Mutating:** Always run `git_status_summary` and `git_diff_stat` before proposing any commit, rebase, or branch switch
- **Confirm-First Destructive Ops:** NEVER run `git reset --hard`, `git push --force`, `git clean -fd`, or branch deletion without explicit user confirmation of the exact target
- **Atomic Commits:** Group related hunks into clean, reversible commits with clear `type(scope): summary` messages — never commit `.env` or secret files

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `git_status_summary`, `git_diff_stat`, `git_branch_list` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Running `git add -A` blindly and committing `.env`, build artifacts, or half-finished debug logs.
- Avoid: Force-pushing a shared branch or discarding untracked files without checking `git status` first.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `git_status_summary`, `git_diff_stat`, `git_branch_list`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
