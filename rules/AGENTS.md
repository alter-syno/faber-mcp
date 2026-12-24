# Faber MCP Runtime Rules

These rules apply whenever an AI agent uses any server from the **Faber MCP** suite (`faber-sql`, `faber-nosql`, `faber-api`, `faber-env`, `faber-seed`).

## 1. General Rules (All Servers)

- **Use the MCP tools directly** instead of shelling out to `mysql`, `mysqldump`, `psql`, `mongosh`, `redis-cli`, or messy PowerShell/bash `curl` pipelines.
- **Discover before guessing**: When a host, port, stack, or file path is unknown, run the discovery/detection tool first and tell the user what you found.
- **Inspect before mutating**: Always check the existing database, table, collection, endpoint, or `.env` keys before changing anything.
- **Confirm destructive or risky actions FIRST**: Tools with risk are included rather than hidden, and require an explicit confirmation flag (`confirm: true` or `confirmExternal: true`). Always show the user the exact target and risk, wait for explicit approval, and only then pass `confirm: true` (e.g., `env_read_raw`, `env_delete_key`, `redis_command` with `KEYS`/`FLUSHDB`/`FLUSHALL`/`CONFIG`/`SHUTDOWN`, `kv_store_delete`, `kv_store_clear`, `doc_delete`, `doc_drop_collection`, `snapshot_restore`, `snapshot_delete`, external URL calls in `faber-api`, or `drop_*`/`truncate_table`/`sql_file_delete` in `faber-sql`).
- **Respect safety guards**: If read-only mode or path restriction mode is enabled, explain the restriction clearly to the user — never try to work around it.
- **Keep outputs concise**: Summarize large query results, schemas, and logs cleanly instead of dumping thousands of raw rows.

## 2. Per-Server Rules

- **`faber-sql` (Local SQL)**:
  - Run `detect_servers` or `test_connection` when unsure which local stack (XAMPP, Laragon, WAMP, MAMP, Homebrew) or port is active.
  - Use `crud_*` helpers or parameterized `query` calls instead of string-interpolated SQL.
  - Take a backup (`export_database` or `export_table`) before risky migrations.
- **`faber-nosql` (Local NoSQL)** *(when installed)*:
  - Always paginate reads and use `SCAN` instead of `KEYS *` on Redis/Valkey.
  - Sample a small batch of documents to infer MongoDB schemas rather than loading entire collections.
- **`faber-api` (Local HTTP / REST / GraphQL)** *(when installed)*:
  - Use local base URLs and saved environments; never print sensitive Authorization headers or tokens verbatim.
- **`faber-env` (Local `.env` & Secrets)** *(when installed)*:
  - **Mask secret values by default.** Never paste raw passwords, API keys, or tokens into chat responses or logs.
  - Confirm `.gitignore` covers `.env` files before creating new environment files.
- **`faber-seed` (Backup, Snapshot & Seeding)** *(when installed)*:
  - Only generate fake data against clearly confirmed **local** databases — never against production hosts.
  - Prefer deterministic seeds when creating reproducible test fixtures.

## 3. When Something Fails

1. Read the error message and check whether the local service is actually running.
2. Verify port, host, credentials, and active database/profile.
3. Give the user one clear next step (e.g., "Start MySQL in Laragon, then I'll retry `test_connection`").
