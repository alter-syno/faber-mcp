---
name: faber-perf
description: Local Benchmark & Profiler MCP server: benchmarks localhost HTTP endpoints (`min/p50/p95/max` ms), guides CPU/heap profiling, and isolates real bottlenecks.
---

# Faber Perf — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-perf/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** backend and frontend developers benchmarking local endpoints, cold starts, memory usage, and p95/p99 latency before deploying.
> **Live Local MCP Tools:** `perf_http_bench`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local endpoint URL or script to profile** — pick an option or fill in: `____`
2. **Target latency/throughput SLA (e.g. p95 < 150ms)** — pick an option or fill in: `____`
3. **Sample size / concurrency needed** — pick an option or fill in: `____`
4. **Suspected bottleneck (DB query / serialization / N+1 / cold start / memory)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`perf_http_bench`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Localhost-only benchmarking by default (`confirmExternal: true` required for remote URLs), measure before optimizing, report p50/p95/p99 not just averages
- **Measure First, Never Guess:** Capture a reproducible baseline (`perf_http_bench`) BEFORE changing code — never optimize imaginary bottlenecks
- **Report Tail Latency:** Always inspect `p95` and `p99` alongside `p50` (averages hide GC pauses and slow DB lock stalls)
- **Localhost Guard:** Benchmark only `localhost`/`127.0.0.1` by default — ask explicit confirmation before hitting any staging/external URL

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `perf_http_bench` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Benchmarking in dev mode (`next dev` / debug build) and mistaking HMR overhead for production latency.
- Avoid: Reporting a single warm-cache run as representative throughput.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `perf_http_bench`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
