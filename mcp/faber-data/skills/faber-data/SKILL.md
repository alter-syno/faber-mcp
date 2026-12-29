---
name: faber-data
description: Entry point and router for Faber Data (10 specialist skills) — Practical analytics & BI: KPI dashboards, cohort tables, funnel drop-offs, data cleaning, chart selection, unbiased surveys, A/B stats, analytical SQL, anomaly triage, and 1-page executive briefs.
---

# Faber Data Router (`faber-data`)

> **Category:** Product & Data · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Cohort & funnel rigor, statistical validity (sample size, Simpson's paradox, p-hacking), Tufte/Cleveland visual clarity, SQL CTE readability.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Practical analytics & BI: KPI dashboards, cohort tables, funnel drop-offs, data cleaning, chart selection, unbiased surveys, A/B stats, analytical SQL, anomaly triage, and 1-page executive briefs.

- **Built for:** analysts, founders, students, and operators turning raw spreadsheets and SQL tables into trustworthy, non-misleading decisions.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-kpi-dash` | Zero-Vanity Executive KPI Dashboard Spec | Designs lean, decision-oriented dashboards with exact metric formulas, target thresholds, refresh cadence, and owners. |
| `faber-cohort` | Retention & Revenue Cohort Table Builder | Designs acquisition/behavior cohort tables (D1/D7/D30 or M1–M12) and interprets real retention curves cleanly. |
| `faber-funnel-drop` | Conversion Funnel Drop-Off & Priority Fix Analyzer | Computes step-to-step vs overall funnel conversion, spots the biggest absolute leak, and ranks fixes by impact. |
| `faber-data-clean` | Dataset Cleaning, Dedupe & Type-Drift Audit Plan | Audits messy CSVs/tables for nulls, duplicates, mixed date formats, outliers, and join explosions before analysis. |
| `faber-chart-pick` | Data-to-Chart Selector & Anti-Misleading Visuals Audit | Picks the exact right chart type for your data relationship and catches deceptive axes, pie clutter, or colorblind traps. |
| `faber-survey-bias` | Survey Question & Sampling Bias Auditor | Fixes leading questions, double-barreled prompts, unbalanced scales, and survey fatigue before launch. |
| `faber-ab-stats` | A/B Test Statistical Sanity Checker | Audits test numbers for p-value validity, statistical power, sample-ratio mismatch (SRM), and multiple-testing traps. |
| `faber-sql-report` | Business-Question-to-Analytical-SQL Blueprint | Translates plain business questions into clean, CTE-structured, NULL-safe SQL queries (Postgres / MySQL / BigQuery / SQLite). |
| `faber-anomaly` | Metric Spike & Drop Root-Cause Triage | Systematically separates tracking bugs, calendar effects, bots, and real product/business shifts when a metric suddenly jumps or crashes. |
| `faber-exec-brief` | 1-Page Data-to-Decision Executive Memo | Distills complex analysis into a crisp, pyramid-structured 1-page memo: Recommendation → 3 Key Findings → Risks → Next Step. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-data` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Data task do you need?
1. `faber-kpi-dash` — Zero-Vanity Executive KPI Dashboard Spec
2. `faber-cohort` — Retention & Revenue Cohort Table Builder
3. `faber-funnel-drop` — Conversion Funnel Drop-Off & Priority Fix Analyzer
4. `faber-data-clean` — Dataset Cleaning, Dedupe & Type-Drift Audit Plan
5. `faber-chart-pick` — Data-to-Chart Selector & Anti-Misleading Visuals Audit
6. `faber-survey-bias` — Survey Question & Sampling Bias Auditor
7. `faber-ab-stats` — A/B Test Statistical Sanity Checker
8. `faber-sql-report` — Business-Question-to-Analytical-SQL Blueprint
9. `faber-anomaly` — Metric Spike & Drop Root-Cause Triage
10. `faber-exec-brief` — 1-Page Data-to-Decision Executive Memo
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-data` — *"Help me choose the right Faber Data skill. Ask me quick interactive questions first."*
- `/faber-kpi-dash` — *"Run zero-vanity executive kpi dashboard spec with real verified baselines."*
- `/faber-exec-brief` — *"Walk me through 1-page data-to-decision executive memo step by step."*
