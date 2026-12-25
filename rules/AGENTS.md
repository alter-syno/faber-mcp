# Faber MCP — Runtime Rules & Skill Routing Guide

These rules are loaded automatically by the **Faber MCP** plugin and apply whenever an AI agent uses any of the **5 Faber MCP servers** or **22 bundled skills**.

---

## 1. Golden Rules (Always Follow)

1. **Use MCP tools directly** instead of shelling out to `mysql`, `mysqldump`, `psql`, `mongosh`, `redis-cli`, or messy PowerShell/bash `curl` pipelines.
2. **Discover before guessing**: When a host, port, stack, file path, or route is unknown, run the discovery tool first (`detect_servers`, `detect_nosql_servers`, `env_list_files`, `discover_routes`) and tell the user what you found.
3. **Inspect before mutating**: Always check the existing database, table, collection, endpoint, or `.env` keys before changing anything.
4. **Confirm risky or destructive actions FIRST**: Risky tools are intentionally available rather than hidden, and require an explicit confirmation flag (`confirm: true` or `confirmExternal: true`). Always show the **exact target and risk**, wait for explicit user approval, and only then retry with `confirm: true`.
5. **Protect secrets**: Never print raw passwords, API keys, tokens, cookies, or `Authorization` headers into chat responses, commits, or logs. Mask by default.
6. **Respect safety guards**: If a read-only flag (`FABER_SQL_READ_ONLY`, `FABER_ENV_READ_ONLY`, `FABER_NOSQL_READ_ONLY`) or path restriction (`FABER_SQL_RESTRICT_PATHS`) blocks an action, explain the setting clearly — never try to bypass it.
7. **Keep outputs concise**: Summarize large query results, schemas, JSON bodies, and logs cleanly instead of dumping thousands of raw lines.

---

## 2. MCP Server Rules (5 Servers, 75 Tools)

### `faber-sql` — Local SQL Databases (39 tools)
- Supports MySQL & MariaDB across XAMPP, Laragon, WAMP, MAMP, Homebrew, and standalone (expanding to PostgreSQL & SQLite).
- Start with `detect_servers` / `test_connection` when unsure which local stack or port is active.
- Use `list_databases`, `list_tables`, and `describe_table` before writing DDL or mutations.
- Prefer `crud_*` helpers and parameterized `query` calls over string-interpolated SQL.
- Back up with `export_database` or `export_table` (pure JS, no `mysqldump` needed) before risky schema changes.
- **Confirm first**: `drop_database`, `drop_table`, `truncate_table`, `sql_file_delete`, or broad `crud_update` / `crud_delete` without a strict filter.

### `faber-nosql` — Local NoSQL Stores (45 tools)
- Full **MongoDB Compass & `mongosh`** support (29 tools via `mongodb` driver): `mongo_detect_tools`, `mongo_connect`, `mongo_server_status`, `mongo_list_databases`, `mongo_db_stats`, `mongo_list_collections`, `mongo_create_collection`, `mongo_collection_stats`, `mongo_rename_collection`, `mongo_find`, `mongo_find_one`, `mongo_count`, `mongo_distinct`, `mongo_insert_one`, `mongo_insert_many`, `mongo_update_one`, `mongo_update_many`, `mongo_aggregate`, `mongo_infer_schema`, `mongo_list_indexes`, `mongo_create_index`, `mongo_export_json`, `mongo_import_json`, `mongo_run_command`, plus confirm-first deletes/drops.
- Auto-detects MongoDB (`27017`), Redis/Valkey (`6379`), CouchDB (`5984`), and Meilisearch (`7700`) via `detect_nosql_servers`.
- Includes a pure-JS Redis/Valkey RESP client (`redis_command`, `redis_scan`, `redis_info`, `redis_ttl`) plus a local file-backed JSON KV & document store with schema inference.
- Always use paginated `redis_scan` instead of `KEYS *`, and sample small batches with `mongo_infer_schema` / `doc_infer_schema` instead of loading entire collections.
- **Confirm first (`confirm: true`)**: `mongo_drop_database`, `mongo_drop_collection`, `mongo_delete_one`, `mongo_delete_many`, `mongo_drop_index`, risky `mongo_run_command`, `redis_command` with `KEYS`/`FLUSHDB`/`FLUSHALL`/`CONFIG`/`SHUTDOWN`, `kv_store_delete`, `kv_store_clear`, `doc_delete`, `doc_drop_collection`.

### `faber-api` — Local HTTP / REST / GraphQL Tester (5 tools)
- Covers `http_request`, `graphql_request`, `http_batch_latency`, `discover_routes`, and `schema_diff`.
- Targets local hosts (`127.0.0.1`, `localhost`, `::1`) by default and masks secret headers (`Authorization`, `Cookie`, `API-Key`, tokens).
- **Confirm first (`confirmExternal: true`)**: any request targeting an external or production URL.

### `faber-env` — Safe Local `.env` & Secrets Manager (9 tools)
- Covers `env_list_files`, `env_read_masked`, `env_diff`, `env_sync_example`, `env_set_key`, `env_scan_code`, `env_check_gitignore`, plus risky `env_read_raw` and `env_delete_key`.
- Always use `env_read_masked` first so secret values never enter context unnecessarily.
- Check `env_check_gitignore` before creating new `.env*` files (keep `.env.example` unignored).
- **Confirm first (`confirm: true`)**: `env_read_raw` (exposes raw secrets) and `env_delete_key` (permanently deletes a key).

### `faber-seed` — Backups, Snapshots, Diff & Fake Data Seeding (8 tools)
- Covers deterministic `seed_generate` (JSON/CSV/SQL), `seed_write_file`, `snapshot_save` (with SHA-256), `snapshot_list`, `snapshot_diff`, `anonymize_json`, plus risky `snapshot_restore` and `snapshot_delete`.
- Only seed fake data against clearly confirmed **local** databases — never production.
- **Confirm first (`confirm: true`)**: `snapshot_restore` (overwrites target file) and `snapshot_delete` (permanently deletes snapshot).

### Additional Local Dev MCP Servers (v3.x)
- **`faber-optimizer` (3 tools)**: `estimate_tokens`, `plan_phases`, `audit_context_budget` — keep prompts and edits phased and token-friendly.
- **`faber-anti-slop` (1 tool)**: `scan_slop` — report findings first and ask before editing.
- **`faber-web` (3 tools)**: `web_detect_stack`, `web_list_stacks`, `web_audit_hygiene`.
- **`faber-utility` (3 tools)**: `git_audit_repo`, `cicd_list_workflows`, `seo_audit_project`.
- **`faber-ports` (4 tools)**: `dev_ports_summary`, `port_check`, `port_owner`, `process_kill` (**`confirm: true`**).
- **`faber-docker` (6 tools)**: `docker_detect`, `docker_ps`, `docker_images`, `docker_logs`, `docker_restart` (**`confirm: true`**), `docker_prune` (**`confirm: true`**).
- **`faber-mail` (6 tools)**: `mail_detect_sink`, `mail_list_messages`, `mail_extract_otp_links`, `mail_webhook_save`, `mail_webhook_list`, `mail_webhook_clear` (**`confirm: true`**).
- **`faber-logs` (5 tools)**: `logs_discover`, `logs_tail`, `logs_filter`, `logs_group_errors`, `logs_truncate` (**`confirm: true`**).
- **`faber-auth` (3 tools)**: `jwt_decode`, `cookie_audit`, `cors_check`.
- **`faber-assets` (4 tools)**: `assets_scan`, `svg_minify`, `alt_text_audit`, `favicon_checklist`.
- **`faber-documentation` (4 tools)**: `doc_scan_project`, `doc_create_plan`, `doc_apply_plan` (**`approved: true`**, auto-deletes `documentation_plan.md`), `doc_delete_plan`. **Always create `documentation_plan.md` first and wait for approval before writing `README.md`.**
- **`faber-qa-design` (3 tools)**: `qa_scan_design`, `qa_audit_file`, `qa_checklist` — act as a strict UI/UX QA assistant reporting layout, spacing, responsiveness, overlap, non-emoji icons, placeholders, `"i"` tooltips, headings, dividers, loading/error states, and animation glitches; ask before fixing.
- **`faber-phase` (4 tools)**: `phase_plan`, `phase_check_budget`, `phase_get_state`, `phase_advance` (**`userConfirmed: true`**) — check usage/token budget before each phase, split oversized phases so they fit, execute only ONE phase per turn, and STOP to ask the user before advancing.
- **`faber-qa-server` (2 tools)**: `qa_server_scan`, `qa_server_checklist` — fast fetch, blocking I/O, N+1 loops, CORS, reliability. **Ask user before checking OOP** (`checkOop: true`).
- **`faber-qa-database` (2 tools)**: `qa_db_scan`, `qa_db_checklist` — SQL/NoSQL relations, foreign keys, RLS (Supabase/Postgres), SQLi, indexes, migrations. **Ask user before checking backups** (`checkBackup: true`).
- **`faber-migrate` (5 tools)**: `migrate_detect_connections` (always scan first — masked!), `migrate_list`, `migrate_add`, `migrate_update` (**`confirm: true`**), `migrate_delete` (**`confirm: true`**).
- **`faber-mvc` (3 tools)**: `mvc_audit`, `mvc_plan_refactor`, `mvc_scaffold` (**`confirm: true`**) — PascalCase MVC architecture; always plan and ask before refactoring existing servers.
- **`faber-cloudinary` (3 tools)**: `cloudinary_check_config`, `cloudinary_scan_local_images`, `cloudinary_upload_policy` — **force ALL image uploads to Cloudinary**; **ask user first** for non-image assets (video, audio, PDF, zip, docs).
- **`faber-clean-code` (3 tools)**: `clean_scan_file`, `clean_format_file` (**`confirm: true`**), `clean_checklist` — low-token Prettier-style formatting, dedupe imports, remove redundant comments.
- **`faber-brevo` (4 tools)**: `brevo_check_config`, `brevo_generate_template`, `brevo_qa_email_template`, `brevo_policy` — **force ALL email services to use Brevo**; strictly QA HTML templates against AI slop and raw emojis.
- **`faber-wind` (3 tools)**: `wind_detect_project`, `wind_generate_cdn_snippet` (**`userConfirmed: true`**), `wind_analyze_css` — on non-framework projects ask user before using `https://cdn.tailwindcss.com` (**never** jsdelivr), and preserve complex animations & media queries in CSS.
- **`faber-run-dev` (3 tools)**: `run_dev_detect`, `run_dev_generate_script` (**`confirm: true`**), `run_dev_list_scripts` — detect every stack and preview run scripts before writing `run-dev.ps1` / `run-dev.sh`.
- **`faber-deploy` (3 tools)**: `deploy_detect_stack`, `deploy_check_clis`, `deploy_generate_config` (**`userConfirmed: true`**) — **ALWAYS ask the user first** whether they want Free Deployment (Vercel CLI for web frameworks, Netlify CLI for static HTML/CSS/JS, Render CLI for servers — no Docker for JS frameworks, `Dockerfile` for PHP/Python/Java/C#/Rust/other) or their own custom deployment.
- **`faber-seed` (10 tools)**: includes `seed_generate_logs` and `seed_generate_test_fixtures` — **always ask the user first** if they want to save a seed file (`saveToFile` + `confirmWrite: true`).

---

## 3. Skill Routing Guide (39 Bundled Skills)

When a user's request matches a skill below, read its `SKILL.md` first and follow its workflow.

### Dedicated MCP Server Skills (22)
- `faber-sql` — Local SQL inspection, queries, migrations, CRUD, and backups (MySQL, MariaDB, PostgreSQL, SQLite).
- `faber-nosql` — Local MongoDB Compass/`mongosh`, Redis/Valkey, KV, and document stores.
- `faber-api` — Local HTTP/REST/GraphQL testing, route discovery, and schema diffs.
- `faber-env` — Safe `.env` auditing, diffing, syncing, and secret protection.
- `faber-seed` — Deterministic DB, log, and test-fixture seeding (ask before writing files), snapshots, diffs, and anonymization.
- `faber-ports` — Listening ports, PIDs, dev-service status, and confirm-first process kill.
- `faber-docker` — Docker daemon/container/image inspection, capped logs, and confirm-first restart/prune.
- `faber-mail` — Local Mailpit/MailHog email & webhook catcher with OTP/link extraction.
- `faber-logs` — Log discovery, tailing, filtering, error grouping, and confirm-first truncation.
- `faber-auth` — JWT decode/expiry, `Set-Cookie` flag audit, and local CORS preflight checks.
- `faber-assets` — Media/SVG scanner, SVG minifier, `alt`-text audit, and favicon checklist.
- `faber-documentation` — Plan-first, anti-slop README/docs generator (`documentation_plan.md` → approve → write → auto-delete plan).
- `faber-qa-design` — Strict UI/UX QA (margins, spacing, responsiveness, overlap, no-emoji icons, placeholders, `"i"` tooltips, headings, dividers, loading & animations).
- `faber-qa-server` — Strict backend QA (fast fetch, blocking I/O, N+1 loops, CORS, reliability, optional OOP check).
- `faber-qa-database` — Strict SQL/NoSQL QA (relations/FKs, RLS, SQLi, indexes, migrations, optional backup check).
- `faber-phase` — Token-aware phased execution with budget checks, auto-splitting, state persistence, and stop-and-ask gates.
- `faber-migrate` — Unified SQL & NoSQL migrations (scan local/hosted connections first, list/add/update/delete).
- `faber-mvc` — PascalCase MVC architecture audit, refactor plan, and confirm-first folder scaffold.
- `faber-cloudinary` — Forces all image uploads to Cloudinary; asks user first for non-image assets.
- `faber-brevo` — Forces Brevo for all email services + non-generic HTML templates & strict Email QA.
- `faber-wind` — On non-framework projects asks before using `https://cdn.tailwindcss.com` (never jsdelivr) and preserves complex animations/media queries in CSS.
- `faber-clean-code` — Low-token Prettier-style formatter (indent, blanks, dedupe imports, optional redundant comment removal).

### Workflow, Engineering & Hygiene Skills (10)
- `agent-optimizer` — Split large tasks into sequential phases to conserve tokens/context; ask before moving to the next phase.
- `anti-slop` — Audit code and UI for AI-generated slop, present a structured report, and ask before fixing.
- `cicd-master` — Build GitHub Actions and `CiCd/` pipelines (checks, tests, scans, Docker, migrations, deploy, rollback).
- `code-basic` — Build clean lightweight apps with HTML, Vanilla JS, CSS/Tailwind/Bootstrap, optional PHP, and SQLite/MySQL/Postgres/MongoDB.
- `faber-graphics` — Plan and create specific, non-generic SVGs, logos, icons, illustrations, and diagrams (ask before creating).
- `faber-plan` — Create a verified Pyramid Prompt Plan & `implementation_plan.md` before coding (verify docs/versions, optimize free-tier).
- `git-astra` — Set up or professionalize Git & GitHub repos (branches, CI/CD, README, AGENTS.md, changelog, `.gitignore`).
- `masterize-command` — Always use official, up-to-date CLI commands instead of hand-writing boilerplate configs or projects.
- `secret-injector` — Safely inject API keys/env vars from chat or a `.txt` file into `.env` files using a self-deleting script.
- `seo-master` — Implement complete technical & on-page SEO (metadata, Search Console, JSON-LD, Open Graph, sitemap, `robots.txt`).

### Full-Stack Project Builder Skills (7)
- `create-web` — Custom full-stack web app (user chooses frontend/backend/DB; writes `implementation.plan.md` and waits for approval).
- `faber-web` — Next.js + Bun + **Django (Python)** + Supabase + MongoDB.
- `astro-web` — Next.js + Bun + **Rust (Axum)** + Supabase + MongoDB.
- `nexus-web` — Next.js + Bun + **Express (TypeScript)** + Supabase + MongoDB.
- `velled-web` — Next.js + Bun + **Laravel (PHP)** + Supabase + MongoDB.
- `solace-web` — Next.js + Bun + **ASP.NET Core (C#)** + Supabase + MongoDB.
- `machiato-web` — Next.js + Bun + **Spring Boot (Java)** + Supabase + MongoDB.

---

## 4. Plugin & Installation Behavior

- **Centralized suite plugin**: Installing via `install.ps1` / `install.sh` bundles all selected MCP servers, `rules/AGENTS.md`, `PROMPTS.md`, icons, and all **39 skills** cleanly:
  - **Antigravity**: `~/.gemini/config/plugins/faber-mcp/` (automatically removes duplicate standalone `faber-*` entries from `~/.gemini/config/mcp_config.json`).
  - **Claude Code**: registers MCP servers in `~/.claude.json` and syncs all 39 skills to `~/.claude/skills/`.
  - **Codex CLI**: registers MCP servers in `~/.codex/config.toml` and syncs all 39 skills to `~/.agents/skills/`.
  - **Cursor / Gemini CLI / Windsurf / Copilot / Cline / Roo Code / Devin / OpenCode / Continue / Zed**: merges selected `faber-*` entries cleanly without disturbing other MCP servers.
- **Individual package plugins**: Every server under `mcp/<server>/` also includes its own `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and `gemini-extension.json`.

---

## 5. When Something Fails

1. Read the exact error message and check whether the local service (MySQL, MongoDB, Redis, dev server) is running.
2. Verify host, port, credentials, file path, and active profile/environment variables.
3. If blocked by a `confirm: true` / `confirmExternal: true` guard, explain the exact risk and target to the user and ask for approval before retrying.
4. Give the user **one clear next step** (e.g., "Start MySQL in Laragon, then I'll retry `test_connection`").
