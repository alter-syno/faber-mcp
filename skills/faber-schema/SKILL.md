---
name: faber-schema
description: Local Schema Diff & Validator MCP server: discovers local OpenAPI/GraphQL/Prisma/JSON schemas, detects breaking field removals/type shifts, and validates payloads.
---

# Faber Schema — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-schema/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** full-stack and API engineers diffing local OpenAPI, GraphQL, Prisma, SQL, and JSON Schema contracts to prevent breaking changes.
> **Live Local MCP Tools:** `schema_find_files`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local repo directory (`cwd`)** — pick an option or fill in: `____`
2. **Schema format (OpenAPI / GraphQL / Prisma / Zod / JSON Schema)** — pick an option or fill in: `____`
3. **Task (breaking-change diff / payload validation / contract design)** — pick an option or fill in: `____`
4. **Active client versions that must stay backward-compatible** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`schema_find_files`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Discover schemas via `schema_find_files`, classify additive vs breaking changes strictly, verify backward compatibility for active clients
- **Discover Schemas First:** Call `schema_find_files` to locate every schema source of truth in the repo
- **Breaking vs Additive Matrix:** Flag **Breaking** (removed fields, narrowed types, new required request fields, renamed enum values) separately from **Safe Additive** (optional fields, new endpoints)
- **Expand-Contract Rollout:** Use expand → dual-write/support → migrate clients → contract instead of hard-renaming live API/DB fields

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `schema_find_files` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Adding a new required field to an existing POST endpoint without a default value (breaks older mobile/web clients immediately).
- Avoid: Changing a numeric ID to a string without versioning or compatibility shims.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `schema_find_files`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
