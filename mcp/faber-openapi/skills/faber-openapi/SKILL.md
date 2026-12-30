---
name: faber-openapi
description: Local OpenAPI Client & Snippet MCP server: parses local OpenAPI/Swagger JSON specs, lists all routes/methods, and generates typed fetch/curl clients offline.
---

# Faber OpenAPI — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-openapi/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** API and frontend engineers inspecting local OpenAPI/Swagger specs and generating clean typed fetch/curl/SDK snippets offline.
> **Live Local MCP Tools:** `openapi_list_endpoints`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local OpenAPI JSON spec path (`specPath`)** — pick an option or fill in: `____`
2. **Goal (list endpoints / generate TypeScript fetch client / curl examples / audit spec quality)** — pick an option or fill in: `____`
3. **Auth style (Bearer / API Key / Cookie)** — pick an option or fill in: `____`
4. **Specific routes to focus on** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`openapi_list_endpoints`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Parse actual local spec via `openapi_list_endpoints`, never invent undocumented endpoints or auth headers, mask bearer tokens in examples
- **Read Real Spec First:** Call `openapi_list_endpoints` to inspect exact HTTP methods, paths, and summaries before writing client code
- **Never Print Raw Tokens:** Use `<TOKEN>` / `$API_KEY` placeholders in every generated curl or SDK snippet
- **Handle Errors & Timeouts:** Include `AbortSignal.timeout()`, non-2xx error parsing, and typed request/response shapes in generated clients

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `openapi_list_endpoints` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Guessing endpoint paths or query parameter names from memory instead of reading the OpenAPI spec.
- Avoid: Ignoring `401`/`422`/`429` error schemas defined in the spec.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `openapi_list_endpoints`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
