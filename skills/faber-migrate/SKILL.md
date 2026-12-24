---
name: faber-migrate
description: Unified SQL & NoSQL database migration manager. Always scans project connections first (local or hosted, masked), then lists, adds, updates, or deletes migrations with confirm-first safety. Use when the user types /faber-migrate.
---

# Faber Migrate — Unified SQL & NoSQL Migration Workflow

Use `/faber-migrate` for creating, updating, reviewing, or deleting database migrations across **MySQL, MariaDB, PostgreSQL, Supabase, SQLite, MongoDB, and Redis**.

## Companion MCP Tools (`faber-migrate`)
- `migrate_detect_connections` — scans `.env*` files for local vs hosted DB connections (**never prints raw secrets**).
- `migrate_list` — lists existing migrations in `migrations/`, `database/migrations/`, `prisma/migrations/`, and `drizzle/`.
- `migrate_add` — creates a new timestamped `.sql` or `.mjs` (NoSQL) migration file with UP/DOWN sections.
- `migrate_update` (**`confirm: true`**) — overwrites an existing migration after user approval.
- `migrate_delete` (**`confirm: true`**) — deletes a migration file after user approval.

## Mandatory Safe Flow
1. **Always scan connections first** (`migrate_detect_connections`) and tell the user whether each detected DB is **local** or **hosted**.
2. **Inspect existing migrations** (`migrate_list`) so naming and ordering stay consistent.
3. Create new migrations with `migrate_add` (never mutate already-applied production migrations without explicit approval).
4. **Confirm with the user first** before calling `migrate_update` or `migrate_delete` with `confirm: true`.
5. For **hosted/production** databases, recommend taking a backup/snapshot first.
