---
name: faber-dbt-model
description: Structures maintainable dbt projects with consistent naming, incremental models, primary-key tests, and zero spaghetti SQL. Part of Faber Data Eng (Product & Data).
---

# Clean dbt Staging → Intermediate → Marts Modeling Guide (`faber-dbt-model`)

> **Suite:** Faber Data Eng · **Category:** Product & Data · **Standards:** Idempotent partition overwrites, Medallion/staging-mart layering, automated freshness/uniqueness tests, zero silent schema breaks.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Structures maintainable dbt projects with consistent naming, incremental models, primary-key tests, and zero spaghetti SQL.

- **Target audience:** data engineers and analytics engineers designing reliable ETL/ELT pipelines, dbt models, data quality tests, and clean warehouses.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Clean dbt Staging → Intermediate → Marts Modeling Guide:
1. Warehouse (BigQuery / Snowflake / Postgres / DuckDB / Redshift): ____
2. Core business entities (users, orders, subscriptions, events): ____
3. Current model sprawl or slow run times: ____
4. Team size: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Warehouse (BigQuery / Snowflake / Postgres / DuckDB / Redshift) | Required before finalizing | Ask once if missing |
| 2 | Core business entities (users, orders, subscriptions, events) | Required before finalizing | Ask once if missing |
| 3 | Current model sprawl or slow run times | Required before finalizing | Ask once if missing |
| 4 | Team size | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **3-Layer Discipline** | **`stg_*`** (1:1 per source table: rename, cast types, UTC timestamps — views) → **`int_*`** (reusable joins/business rules) → **`fct_*` / `dim_*`** (clean BI marts — tables/incremental) | Verify online / official primary source when live |
| **Mandatory `unique` + `not_null` on Every PK** | Test every mart's primary key and foreign keys on every CI run so fan-out join explosions get caught before execs see them! | Verify online / official primary source when live |
| **Use Incremental Only When Needed** | Keep tables simple full-refresh until build time/cost justifies incremental complexity | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Joining 14 raw tables directly inside one 900-line BI query.
2. **Avoid:** Skipping `unique` PK tests and silently duplicating rows via a many-to-many join.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (3-Layer Discipline) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Joining 14 raw tables directly inside one 900-line BI query).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Clean dbt Staging → Intermediate → Marts Modeling Guide — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-data-eng` when the user's request shifts to another task inside Faber Data Eng.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-dbt-model` — *"Help me with clean dbt staging → intermediate → marts modeling guide. Ask me the quick interactive questions first."*
- `/faber-dbt-model` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-dbt-model` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
