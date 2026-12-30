---
name: faber-bench-db
description: Local SQL Query-Plan & Index Bench MCP server: lints SQL anti-patterns, guides safe `EXPLAIN ANALYZE` benchmarking, and designs covering/composite indexes.
---

# Faber Bench DB — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-bench-db/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** backend engineers diagnosing slow SQL queries, missing composite indexes, and sequential scans on local Postgres, MySQL, and SQLite.
> **Live Local MCP Tools:** `bench_db_analyze_sql`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **SQL engine (PostgreSQL / MySQL / MariaDB / SQLite)** — pick an option or fill in: `____`
2. **Exact slow query (paste SQL)** — pick an option or fill in: `____`
3. **Table row counts & existing indexes** — pick an option or fill in: `____`
4. **Target latency (ms)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`bench_db_analyze_sql`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Static SQL linting via `bench_db_analyze_sql`, pair with read-only `EXPLAIN (ANALYZE, BUFFERS)`, never run `EXPLAIN ANALYZE` on mutating `UPDATE/DELETE` without `BEGIN; ... ROLLBACK;`
- **Lint & Explain First:** Run `bench_db_analyze_sql` and inspect `EXPLAIN (ANALYZE, BUFFERS)` — look for `Seq Scan` on large tables, huge `Rows Removed by Filter`, and disk sorts
- **Composite Index Column Order:** Put equality predicates (`=`) FIRST, range predicates (`>`, `<`, `BETWEEN`) SECOND, and `ORDER BY` / covering `INCLUDE` columns after
- **Safe Mutation Explain:** NEVER run `EXPLAIN ANALYZE` on `UPDATE`/`DELETE` directly — wrap in `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `bench_db_analyze_sql` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Adding 12 separate single-column indexes (bloats writes!) instead of 1 well-ordered composite index.
- Avoid: Benchmarking on a 50-row local seed table where the planner always chooses a sequential scan anyway.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `bench_db_analyze_sql`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
