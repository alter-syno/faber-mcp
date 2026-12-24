---
name: faber-sql
description: Use the Faber SQL MCP server (39 tools) to detect, inspect, query, modify, migrate, export, and import local SQL databases (MySQL/MariaDB on XAMPP, Laragon, WAMP, MAMP, Homebrew, standalone; expanding to PostgreSQL & SQLite). Use whenever a task involves local SQL databases, tables, indexes, views, SQL queries, CRUD operations, .sql scripts, or .sql/.csv/.json backups.
---

# Faber SQL — Agent Skill Guide

Use the `faber-sql` MCP tools directly instead of running shell commands like `mysql`, `mariadb`, or `mysqldump`.

## When to Use This Skill
- Inspecting local databases, tables, columns, indexes, views, or stored routines
- Creating/altering databases or tables, or writing and executing `.sql` migration scripts
- Running safe parameterized queries, `EXPLAIN` plans, or CRUD operations
- Backing up, exporting, or importing `.sql`, `.csv`, or `.json` files
- Switching between local stacks (XAMPP, Laragon, WAMP, MAMP, Homebrew, standalone)

## Tool Map (39 Tools)

| Category | Tools |
| :--- | :--- |
| **Connection & Discovery** | `detect_servers`, `test_connection`, `use_connection`, `list_profiles`, `server_status` |
| **Databases** | `list_databases`, `create_database`, `alter_database`, `drop_database`, `use_database`, `database_info` |
| **Schema / DDL** | `list_tables`, `describe_table`, `create_table`, `alter_table`, `drop_table`, `truncate_table`, `rename_table`, `copy_table`, `manage_index`, `manage_view`, `list_routines` |
| **SQL & CRUD** | `query`, `explain_query`, `crud_select`, `crud_count`, `crud_insert`, `crud_update`, `crud_upsert`, `crud_delete` |
| **SQL Files** | `sql_file_write`, `sql_file_read`, `sql_file_delete`, `sql_file_list`, `sql_file_execute` |
| **Export & Import** | `export_database`, `export_table`, `export_query`, `import_file` |

## Step-by-Step Workflow

1. **Confirm the server connection first**
   - Call `detect_servers` if you don't know which local SQL server or port is running.
   - Call `test_connection` or `server_status` if a query fails.
   - Use `use_connection` to switch between XAMPP, Laragon, WAMP, MAMP, or custom hosts/ports.
2. **Inspect before editing**
   - Run `list_databases` → `use_database` → `list_tables` → `describe_table` before writing DDL or mutations so column names, types, and foreign keys are exact.
3. **Prefer safe, structured tools**
   - Use `crud_select`, `crud_count`, `crud_insert`, `crud_update`, `crud_upsert`, and `crud_delete` for routine row operations.
   - Use parameterized `query` calls whenever passing user-supplied values.
   - Use `explain_query` before recommending index or query optimizations.
4. **Back up before risky changes**
   - Before destructive schema changes or bulk updates, run `export_database` or `export_table` (pure JS — no `mysqldump` required).
5. **Confirm destructive operations**
   - Always confirm the exact database, table, file path, and `WHERE` condition with the user before calling `drop_database`, `drop_table`, `truncate_table`, `sql_file_delete`, or broad `crud_update` / `crud_delete`.
6. **Respect safety guards**
   - If `FABER_SQL_READ_ONLY=true` or `FABER_SQL_RESTRICT_PATHS=true` blocks a call, explain the setting clearly instead of trying to bypass it.
