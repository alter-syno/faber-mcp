# Faber Data (`faber-data`)

> **Product & Data Suite · 11 Skills** (1 router + 10 specialists)
> Practical analytics & BI: KPI dashboards, cohort tables, funnel drop-offs, data cleaning, chart selection, unbiased surveys, A/B stats, analytical SQL, anomaly triage, and 1-page executive briefs.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-data`](./skills/faber-data/SKILL.md) | Faber Data Router | Entry point that routes to the matching specialist skill |
| [`faber-kpi-dash`](./skills/faber-kpi-dash/SKILL.md) | Zero-Vanity Executive KPI Dashboard Spec | Designs lean, decision-oriented dashboards with exact metric formulas, target thresholds, refresh cadence, and owners. |
| [`faber-cohort`](./skills/faber-cohort/SKILL.md) | Retention & Revenue Cohort Table Builder | Designs acquisition/behavior cohort tables (D1/D7/D30 or M1–M12) and interprets real retention curves cleanly. |
| [`faber-funnel-drop`](./skills/faber-funnel-drop/SKILL.md) | Conversion Funnel Drop-Off & Priority Fix Analyzer | Computes step-to-step vs overall funnel conversion, spots the biggest absolute leak, and ranks fixes by impact. |
| [`faber-data-clean`](./skills/faber-data-clean/SKILL.md) | Dataset Cleaning, Dedupe & Type-Drift Audit Plan | Audits messy CSVs/tables for nulls, duplicates, mixed date formats, outliers, and join explosions before analysis. |
| [`faber-chart-pick`](./skills/faber-chart-pick/SKILL.md) | Data-to-Chart Selector & Anti-Misleading Visuals Audit | Picks the exact right chart type for your data relationship and catches deceptive axes, pie clutter, or colorblind traps. |
| [`faber-survey-bias`](./skills/faber-survey-bias/SKILL.md) | Survey Question & Sampling Bias Auditor | Fixes leading questions, double-barreled prompts, unbalanced scales, and survey fatigue before launch. |
| [`faber-ab-stats`](./skills/faber-ab-stats/SKILL.md) | A/B Test Statistical Sanity Checker | Audits test numbers for p-value validity, statistical power, sample-ratio mismatch (SRM), and multiple-testing traps. |
| [`faber-sql-report`](./skills/faber-sql-report/SKILL.md) | Business-Question-to-Analytical-SQL Blueprint | Translates plain business questions into clean, CTE-structured, NULL-safe SQL queries (Postgres / MySQL / BigQuery / SQLite). |
| [`faber-anomaly`](./skills/faber-anomaly/SKILL.md) | Metric Spike & Drop Root-Cause Triage | Systematically separates tracking bugs, calendar effects, bots, and real product/business shifts when a metric suddenly jumps or crashes. |
| [`faber-exec-brief`](./skills/faber-exec-brief/SKILL.md) | 1-Page Data-to-Decision Executive Memo | Distills complex analysis into a crisp, pyramid-structured 1-page memo: Recommendation → 3 Key Findings → Risks → Next Step. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-data`)
- **Local Installer:** Select `faber-data` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
