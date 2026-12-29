---
name: faber-data-conv
description: Converts structured data across CSV, JSON, YAML, and TOML while preserving types, quoting, escaping, and nested schemas. Part of Faber Convert (Utilities).
---

# Lossless CSV / JSON / YAML / TOML Converter (`faber-data-conv`)

> **Suite:** Faber Convert · **Category:** Utilities · **Standards:** RFC 8259 (JSON), RFC 4180 (CSV), YAML 1.2 (avoid YAML 1.1 Norway problem), TOML 1.0, GFM Tables, ECMAScript/PCRE2/RE2 Regex, Vixie 5-field Cron & IANA TZDB.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Converts structured data across CSV, JSON, YAML, and TOML while preserving types, quoting, escaping, and nested schemas.

- **Target audience:** developers, analysts, sysadmins, and operations staff converting data formats, regexes, crons, and timezones without subtle bugs.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Lossless CSV / JSON / YAML / TOML Converter:
1. Source format & target format (CSV / JSON / YAML / TOML / NDJSON): ____
2. Sample input or schema: ____
3. Type preservation needs (leading zeros, big ints, nulls, dates): ____
4. Flattening rule for nested objects/arrays (dot notation / JSON string): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Source format & target format (CSV / JSON / YAML / TOML / NDJSON) | Required before finalizing | Ask once if missing |
| 2 | Sample input or schema | Required before finalizing | Ask once if missing |
| 3 | Type preservation needs (leading zeros, big ints, nulls, dates) | Required before finalizing | Ask once if missing |
| 4 | Flattening rule for nested objects/arrays (dot notation / JSON string) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **YAML 1.2 Safety** | Quote `yes`, `no`, `on`, `off`, `NO`, and leading-zero codes (`"00123"`) to avoid YAML 1.1 coercion | Verify online / official docs when version-sensitive |
| **RFC 4180 CSV** | Double-quote fields containing commas, quotes, or newlines; escape `"` as `""`; UTF-8 without BOM unless Excel-requested | Verify online / official docs when version-sensitive |
| **JSON Strictness** | RFC 8259: double-quoted keys/strings, no trailing commas, no comments, no `NaN`/`Infinity` | Verify online / official docs when version-sensitive |
| **BigInt Precision** | Keep >53-bit IDs (`>9007199254740991`) as strings in JSON to prevent JS precision loss | Verify online / official docs when version-sensitive |
| **CSV Injection** | Prefix cells starting with `=`, `+`, `-`, `@` with a single quote when exporting untrusted text for Excel | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Converting phone numbers or ZIP codes (`0917...`, `00412`) into integers and stripping leading zeros.
2. **Avoid:** Letting YAML parse country code `NO` (Norway) as boolean `false`.
3. **Avoid:** Dropping nested arrays silently during JSON-to-CSV flattening.
4. **Avoid:** Breaking UTF-8 characters in Excel on Windows without clarifying UTF-8 vs UTF-8-BOM.

## 7. Pre-Answer Action Checklist

- [ ] Verify round-trip schema fidelity (row count, key names, null vs empty string).
- [ ] Confirm leading-zero strings and >53-bit integers remain quoted strings.
- [ ] Validate output syntax against RFC 8259 / RFC 4180 / YAML 1.2 / TOML 1.0.
- [ ] Sanitize formula-injection prefixes if CSV targets spreadsheets.
- [ ] Flag any lossy transformation explicitly before outputting.

## 8. Compact Output Template

```markdown
### Lossless CSV / JSON / YAML / TOML Converter — Summary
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
- `/faber-data-conv` — *"Help me with lossless csv / json / yaml / toml converter. Ask me the quick interactive questions first."*
- `/faber-data-conv` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-data-conv` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
