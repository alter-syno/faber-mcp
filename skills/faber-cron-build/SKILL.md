---
name: faber-cron-build
description: Builds and verifies 5-field standard cron, 6-field Quartz/Spring, GitHub Actions, and Vercel/Cloudflare schedules with next-run previews. Part of Faber Convert (Utilities).
---

# Cron Expression Builder, Translator & Schedule Verifier (`faber-cron-build`)

> **Suite:** Faber Convert · **Category:** Utilities · **Standards:** RFC 8259 (JSON), RFC 4180 (CSV), YAML 1.2 (avoid YAML 1.1 Norway problem), TOML 1.0, GFM Tables, ECMAScript/PCRE2/RE2 Regex, Vixie 5-field Cron & IANA TZDB.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Builds and verifies 5-field standard cron, 6-field Quartz/Spring, GitHub Actions, and Vercel/Cloudflare schedules with next-run previews.

- **Target audience:** developers, analysts, sysadmins, and operations staff converting data formats, regexes, crons, and timezones without subtle bugs.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Cron Expression Builder, Translator & Schedule Verifier:
1. Target platform (Linux crontab / GitHub Actions / Vercel / Cloudflare / AWS EventBridge / Spring): ____
2. Desired schedule in plain language: ____
3. Timezone (UTC vs local IANA zone, e.g. Asia/Manila): ____
4. Overlap / missed-run behavior needed: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target platform (Linux crontab / GitHub Actions / Vercel / Cloudflare / AWS EventBridge / Spring) | Required before finalizing | Ask once if missing |
| 2 | Desired schedule in plain language | Required before finalizing | Ask once if missing |
| 3 | Timezone (UTC vs local IANA zone, e.g. Asia/Manila) | Required before finalizing | Ask once if missing |
| 4 | Overlap / missed-run behavior needed | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **5-Field Standard** | `minute(0-59) hour(0-23) dom(1-31) month(1-12) dow(0-6, 0=Sun)` | Verify online / official docs when version-sensitive |
| **UTC Default** | GitHub Actions, Vercel Cron, and Cloudflare Workers Cron ALWAYS evaluate in **UTC** — convert local time explicitly | Verify online / official docs when version-sensitive |
| **DOM + DOW Pitfall** | In Vixie cron, setting BOTH day-of-month and day-of-week acts as **OR**, not AND | Verify online / official docs when version-sensitive |
| **DST Gaps** | Schedules between 01:00–03:00 in DST-observing zones can fire twice or skip — prefer UTC | Verify online / official docs when version-sensitive |
| **Platform Limits** | Verify platform minimum interval (e.g. Vercel Hobby = daily; GitHub Actions = 5 min minimum, best-effort delay) | Verify online / official docs when version-sensitive |

## 5. Step-by-Step Execution Protocol

1. **Collect missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with optional free-text input.
2. **Fact-check online first** — verify any version-dependent CLI flag, platform quota, RFC rule, or standard before writing commands or claims.
3. **Screen safety & data-loss risks first** — surface destructive operations, secret-exposure risks, or irreversible steps before convenience optimizations.
4. **Apply exact baselines** — follow Section 4 standards strictly; show exact units, paths, formulas, and dry-run previews.
5. **Separate verified facts from assumptions** — label assumptions `[ESTIMATE]` and unverified external limits `[VERIFY]`.
6. **Deliver compact, usable output** — prefer tables, ready-to-paste templates, and dry-run commands over long narrative essays.
7. **Self-audit before replying** — run every item in Section 7 and verify zero generic AI filler.
8. **Offer one crisp next step** — ask what single item the user wants to execute, refine, or verify next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Assuming GitHub Actions or Vercel cron runs in local Manila/EST time instead of UTC.
2. **Avoid:** Writing `0 9 1-7 * 1` expecting 'first Monday of the month' (Vixie cron runs on days 1–7 AND every Monday!).
3. **Avoid:** Using 6-field seconds syntax on a 5-field crontab (or vice versa).
4. **Avoid:** Scheduling heavy jobs at `:00` top-of-the-hour when cloud queues spike (use jittered minutes like `17` or `43`).

## 7. Pre-Answer Action Checklist

- [ ] Verify exact field count (5 vs 6 vs AWS `cron(...)`) for the target platform.
- [ ] Convert local timezone to UTC when platform is UTC-only, showing both times.
- [ ] Print the next 5 concrete run timestamps with weekday names.
- [ ] Check for DOM+DOW OR-logic trap and DST edge cases.
- [ ] Warn on platform plan limits (mark `[VERIFY]` if plan tier unknown).

## 8. Compact Output Template

```markdown
### Cron Expression Builder, Translator & Schedule Verifier — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Risk Flags:** <None OR exact blocker>

### Action Plan / Table
| Item | Exact Value / Command / Rule | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification / dry-run step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Destructive or irreversible changes:** Always require an explicit dry-run preview and clear user confirmation before deleting, overwriting, or publishing.
- **Related suite router:** Return to `faber-convert` when the user's request shifts to another task inside Faber Convert.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-cron-build` — *"Help me with cron expression builder, translator & schedule verifier. Ask me the quick interactive questions first."*
- `/faber-cron-build` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-cron-build` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
