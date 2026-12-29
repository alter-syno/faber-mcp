---
name: faber-convert
description: Entry point and router for Faber Convert (5 specialist skills) — Lossless CSV/JSON/YAML/TOML conversion, Markdown table formatting, regex debugging, cron building, and IANA timezone math.
---

# Faber Convert Router (`faber-convert`)

> **Category:** Utilities · **Total Skills:** 6 (1 router + 5 specialists)
> **Standards:** RFC 8259 (JSON), RFC 4180 (CSV), YAML 1.2 (avoid YAML 1.1 Norway problem), TOML 1.0, GFM Tables, ECMAScript/PCRE2/RE2 Regex, Vixie 5-field Cron & IANA TZDB.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
Lossless CSV/JSON/YAML/TOML conversion, Markdown table formatting, regex debugging, cron building, and IANA timezone math.

- **Built for:** developers, analysts, sysadmins, and operations staff converting data formats, regexes, crons, and timezones without subtle bugs.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-data-conv` | Lossless CSV / JSON / YAML / TOML Converter | Converts structured data across CSV, JSON, YAML, and TOML while preserving types, quoting, escaping, and nested schemas. |
| `faber-md-table` | Markdown Table Builder, Formatter & Data Cleaner | Turns messy lists, pasted spreadsheets, or JSON arrays into crisp, aligned GitHub-Flavored Markdown tables with proper escaping. |
| `faber-regex-lab` | Regex Builder, Explainer & ReDoS Safety Auditor | Writes and debugs exact regular expressions for JS, Python, PCRE2, Rust, or RE2 with edge-case test suites and backtracking safety checks. |
| `faber-cron-build` | Cron Expression Builder, Translator & Schedule Verifier | Builds and verifies 5-field standard cron, 6-field Quartz/Spring, GitHub Actions, and Vercel/Cloudflare schedules with next-run previews. |
| `faber-time-zone` | IANA Timezone, Epoch & Global Meeting Time Converter | Converts Unix timestamps, ISO 8601 strings, and multi-timezone schedules using IANA zones with DST verification. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-convert` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber Convert task do you need?
1. `faber-data-conv` — Lossless CSV / JSON / YAML / TOML Converter
2. `faber-md-table` — Markdown Table Builder, Formatter & Data Cleaner
3. `faber-regex-lab` — Regex Builder, Explainer & ReDoS Safety Auditor
4. `faber-cron-build` — Cron Expression Builder, Translator & Schedule Verifier
5. `faber-time-zone` — IANA Timezone, Epoch & Global Meeting Time Converter
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-convert` — *"Help me choose the right Faber Convert workflow. Ask me quick interactive questions first."*
- `/faber-data-conv` — *"Run lossless csv / json / yaml / toml converter with a dry-run preview first."*
- `/faber-time-zone` — *"Design iana timezone, epoch & global meeting time converter using verified standards."*
