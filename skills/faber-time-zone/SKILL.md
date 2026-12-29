---
name: faber-time-zone
description: Converts Unix timestamps, ISO 8601 strings, and multi-timezone schedules using IANA zones with DST verification. Part of Faber Convert (Utilities).
---

# IANA Timezone, Epoch & Global Meeting Time Converter (`faber-time-zone`)

> **Suite:** Faber Convert · **Category:** Utilities · **Standards:** RFC 8259 (JSON), RFC 4180 (CSV), YAML 1.2 (avoid YAML 1.1 Norway problem), TOML 1.0, GFM Tables, ECMAScript/PCRE2/RE2 Regex, Vixie 5-field Cron & IANA TZDB.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Converts Unix timestamps, ISO 8601 strings, and multi-timezone schedules using IANA zones with DST verification.

- **Target audience:** developers, analysts, sysadmins, and operations staff converting data formats, regexes, crons, and timezones without subtle bugs.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for IANA Timezone, Epoch & Global Meeting Time Converter:
1. Source time / Unix timestamp (seconds or ms) / ISO string: ____
2. Source & target cities or IANA zones (e.g. Asia/Manila, America/New_York, UTC): ____
3. Exact calendar date (required for DST accuracy): ____
4. Output format (human table / ISO 8601 / RFC 3339 / Unix epoch): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Source time / Unix timestamp (seconds or ms) / ISO string | Required before finalizing | Ask once if missing |
| 2 | Source & target cities or IANA zones (e.g. Asia/Manila, America/New_York, UTC) | Required before finalizing | Ask once if missing |
| 3 | Exact calendar date (required for DST accuracy) | Required before finalizing | Ask once if missing |
| 4 | Output format (human table / ISO 8601 / RFC 3339 / Unix epoch) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **IANA Names Only** | Use `America/New_York`, `Asia/Manila`, `Europe/London` — never ambiguous abbreviations (`CST`, `IST`, `EST`) | Verify online / official docs when version-sensitive |
| **Date-Dependent DST** | Always check the specific date: US/EU switch DST on different weeks; `Asia/Manila` (`UTC+8`) has NO DST | Verify online / official docs when version-sensitive |
| **Epoch Precision** | 10 digits = seconds (`1700000000`), 13 digits = milliseconds (`1700000000000`), 16 = microseconds, 19 = nanoseconds | Verify online / official docs when version-sensitive |
| **ISO 8601 Storage** | Store UTC (`2026-12-30T01:45:00Z`) for events in the past; store local time + IANA zone for future recurring schedules | Verify online / official docs when version-sensitive |
| **Overlap Window** | Highlight reasonable work hours (`08:00–19:00` local) across all participants in a compact matrix | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Treating `CST` as unambiguous (it means US Central UTC-6, China Standard UTC+8, and Cuba UTC-5).
2. **Avoid:** Hardcoding `UTC-5` for New York year-round instead of `UTC-4` during EDT.
3. **Avoid:** Confusing 10-digit Unix seconds with 13-digit JS milliseconds (off by 1000×).
4. **Avoid:** Forgetting date rollover (`+1 day` / `-1 day`) across the International Date Line.

## 7. Pre-Answer Action Checklist

- [ ] Resolve every city to its canonical IANA timezone identifier.
- [ ] Verify DST offset for the exact calendar date (never assume current month).
- [ ] Show explicit date + weekday rollover (`Tue Dec 29` vs `Wed Dec 30`).
- [ ] Verify epoch digit length (s vs ms vs µs).
- [ ] Display final comparison in a clean aligned table.

## 8. Compact Output Template

```markdown
### IANA Timezone, Epoch & Global Meeting Time Converter — Summary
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
- `/faber-time-zone` — *"Help me with iana timezone, epoch & global meeting time converter. Ask me the quick interactive questions first."*
- `/faber-time-zone` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-time-zone` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
