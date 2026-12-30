---
name: faber-data-eng
description: Entry point and router for Faber Data Eng (10 specialist skills) — Data engineering & pipelines: ETL/ELT design, dbt modeling, CDC streaming, Parquet/partition tuning, data quality gates, lakehouse setups, Airflow DAGs, semantic layers, lineage, and safe backfills.
---

# Faber Data Eng Router (`faber-data-eng`)

> **Category:** Product & Data · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Idempotent partition overwrites, Medallion/staging-mart layering, automated freshness/uniqueness tests, zero silent schema breaks.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Data engineering & pipelines: ETL/ELT design, dbt modeling, CDC streaming, Parquet/partition tuning, data quality gates, lakehouse setups, Airflow DAGs, semantic layers, lineage, and safe backfills.

- **Built for:** data engineers and analytics engineers designing reliable ETL/ELT pipelines, dbt models, data quality tests, and clean warehouses.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-etl-design` | Idempotent ETL / ELT Pipeline Architecture Blueprint | Designs reliable batch or incremental pipelines with clear watermarks, late-arriving data handling, and zero duplicate rows on retry. |
| `faber-dbt-model` | Clean dbt Staging → Intermediate → Marts Modeling Guide | Structures maintainable dbt projects with consistent naming, incremental models, primary-key tests, and zero spaghetti SQL. |
| `faber-cdc-stream` | Change Data Capture (CDC) & Streaming Ingestion Guide | Designs Debezium/logical-replication CDC pipelines cleanly with schema evolution, tombstone deletes, and ordering guarantees. |
| `faber-parquet-opt` | Parquet, Partitioning & Warehouse Query-Cost Optimizer | Cuts BigQuery/Snowflake/Athena/DuckDB scan costs 5–20× using proper Parquet file sizing, date partitioning, and clustering keys. |
| `faber-data-qual` | Automated Data Quality Contracts & Freshness Gates | Catches broken upstream APIs, null spikes, schema drift, and stale tables BEFORE stakeholders open Monday dashboards. |
| `faber-lakehouse` | Pragmatic Lakehouse & DuckDB / Iceberg Architecture | Chooses the simplest modern analytics stack (DuckDB/Postgres vs Iceberg/Delta Lake vs BigQuery/Snowflake) matched to actual data size. |
| `faber-airflow-dag` | Clean, Maintainable Airflow / Dagster / Prefect Orchestration | Eliminates brittle monolithic DAGs using atomic idempotent tasks, logical-date templating, retries, and clean sensor timeouts. |
| `faber-bi-semantic` | Single-Source-of-Truth Metrics & Semantic Layer Spec | Stops 'Marketing says revenue is $120k, Finance says $98k' fights by defining canonical metrics once in code. |
| `faber-lineage-doc` | Clear Data Lineage, Dictionary & Ownership Catalog | Documents where critical tables come from, who owns them, PII sensitivity, and downstream dashboards in lightweight markdown/YAML. |
| `faber-backfill-op` | Safe Historical Data Backfill & Reprocessing Runbook | Reprocesses months of historical data cleanly in controlled chunks without overwhelming production DBs or blowing warehouse budgets. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-data-eng` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Data Eng task do you need?
1. `faber-etl-design` — Idempotent ETL / ELT Pipeline Architecture Blueprint
2. `faber-dbt-model` — Clean dbt Staging → Intermediate → Marts Modeling Guide
3. `faber-cdc-stream` — Change Data Capture (CDC) & Streaming Ingestion Guide
4. `faber-parquet-opt` — Parquet, Partitioning & Warehouse Query-Cost Optimizer
5. `faber-data-qual` — Automated Data Quality Contracts & Freshness Gates
6. `faber-lakehouse` — Pragmatic Lakehouse & DuckDB / Iceberg Architecture
7. `faber-airflow-dag` — Clean, Maintainable Airflow / Dagster / Prefect Orchestration
8. `faber-bi-semantic` — Single-Source-of-Truth Metrics & Semantic Layer Spec
9. `faber-lineage-doc` — Clear Data Lineage, Dictionary & Ownership Catalog
10. `faber-backfill-op` — Safe Historical Data Backfill & Reprocessing Runbook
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
- `/faber-data-eng` — *"Help me choose the right Faber Data Eng skill. Ask me quick interactive questions first."*
- `/faber-etl-design` — *"Run idempotent etl / elt pipeline architecture blueprint with real verified baselines."*
- `/faber-backfill-op` — *"Walk me through safe historical data backfill & reprocessing runbook step by step."*
