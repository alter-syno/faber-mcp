---
name: faber-deps
description: Local Dependency & Security Auditor MCP server: inspects npm/bun/pnpm/pip/Cargo/Go manifests and lockfiles, flags vulnerabilities, outdated majors, and unused bloat.
---

# Faber Deps — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-deps/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** engineers auditing local package lockfiles, CVE advisories, outdated dependencies, license compliance, and unused packages.
> **Live Local MCP Tools:** `deps_inspect_manifests`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Project directory (`cwd`)** — pick an option or fill in: `____`
2. **Goal (CVE security audit / safe minor updates / major upgrade plan / unused dep cleanup)** — pick an option or fill in: `____`
3. **Package manager (bun / npm / pnpm / pip / cargo / go)** — pick an option or fill in: `____`
4. **Runtime constraints (Node/Python/Go version)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`deps_inspect_manifests`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Lockfile-first inspection (`deps_inspect_manifests`), verify live CVEs/changelogs online (`[VERIFY]`), incremental semver upgrades with test verification
- **Inspect Manifests First:** Call `deps_inspect_manifests` to confirm the exact package manager and lockfile — never mix `npm` and `bun`/`pnpm` lockfiles
- **Verify Advisories & Breaking Changes:** Verify CVE severity, exploitability in your actual code path, and major-version migration notes online (`[VERIFY]`)
- **Batch Safely:** Separate patch/minor security fixes from breaking major upgrades and run tests after each group

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `deps_inspect_manifests` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Running `npm audit fix --force` blindly and introducing breaking major-version regressions.
- Avoid: Deleting lockfiles instead of resolving peer-dependency conflicts cleanly.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `deps_inspect_manifests`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
