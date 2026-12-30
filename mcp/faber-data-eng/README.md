# Faber Data Eng (`faber-data-eng`)

> **Product & Data Suite · 11 Skills** (1 router + 10 specialists)
> Data engineering & pipelines: ETL/ELT design, dbt modeling, CDC streaming, Parquet/partition tuning, data quality gates, lakehouse setups, Airflow DAGs, semantic layers, lineage, and safe backfills.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-data-eng`](./skills/faber-data-eng/SKILL.md) | Faber Data Eng Router | Entry point that routes to the matching specialist skill |
| [`faber-etl-design`](./skills/faber-etl-design/SKILL.md) | Idempotent ETL / ELT Pipeline Architecture Blueprint | Designs reliable batch or incremental pipelines with clear watermarks, late-arriving data handling, and zero duplicate rows on retry. |
| [`faber-dbt-model`](./skills/faber-dbt-model/SKILL.md) | Clean dbt Staging → Intermediate → Marts Modeling Guide | Structures maintainable dbt projects with consistent naming, incremental models, primary-key tests, and zero spaghetti SQL. |
| [`faber-cdc-stream`](./skills/faber-cdc-stream/SKILL.md) | Change Data Capture (CDC) & Streaming Ingestion Guide | Designs Debezium/logical-replication CDC pipelines cleanly with schema evolution, tombstone deletes, and ordering guarantees. |
| [`faber-parquet-opt`](./skills/faber-parquet-opt/SKILL.md) | Parquet, Partitioning & Warehouse Query-Cost Optimizer | Cuts BigQuery/Snowflake/Athena/DuckDB scan costs 5–20× using proper Parquet file sizing, date partitioning, and clustering keys. |
| [`faber-data-qual`](./skills/faber-data-qual/SKILL.md) | Automated Data Quality Contracts & Freshness Gates | Catches broken upstream APIs, null spikes, schema drift, and stale tables BEFORE stakeholders open Monday dashboards. |
| [`faber-lakehouse`](./skills/faber-lakehouse/SKILL.md) | Pragmatic Lakehouse & DuckDB / Iceberg Architecture | Chooses the simplest modern analytics stack (DuckDB/Postgres vs Iceberg/Delta Lake vs BigQuery/Snowflake) matched to actual data size. |
| [`faber-airflow-dag`](./skills/faber-airflow-dag/SKILL.md) | Clean, Maintainable Airflow / Dagster / Prefect Orchestration | Eliminates brittle monolithic DAGs using atomic idempotent tasks, logical-date templating, retries, and clean sensor timeouts. |
| [`faber-bi-semantic`](./skills/faber-bi-semantic/SKILL.md) | Single-Source-of-Truth Metrics & Semantic Layer Spec | Stops 'Marketing says revenue is $120k, Finance says $98k' fights by defining canonical metrics once in code. |
| [`faber-lineage-doc`](./skills/faber-lineage-doc/SKILL.md) | Clear Data Lineage, Dictionary & Ownership Catalog | Documents where critical tables come from, who owns them, PII sensitivity, and downstream dashboards in lightweight markdown/YAML. |
| [`faber-backfill-op`](./skills/faber-backfill-op/SKILL.md) | Safe Historical Data Backfill & Reprocessing Runbook | Reprocesses months of historical data cleanly in controlled chunks without overwhelming production DBs or blowing warehouse budgets. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-data-eng`)
- **Local Installer:** Select `faber-data-eng` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
