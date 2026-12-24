---
name: faber-sql
description: Use the Faber SQL MCP server (39 tools) to detect, inspect, query, modify, migrate, export, and import local MySQL/MariaDB databases (XAMPP, Laragon, WAMP, MAMP, Homebrew, standalone). Use whenever the task involves MySQL/MariaDB databases, tables, SQL queries, CRUD operations, .sql scripts, or .sql/.csv/.json backups.
---

# Faber SQL Workflow

Use the `faber-sql` MCP tools directly instead of shelling out to `mysql` or `mysqldump`.

## Tool Categories (39)

- **Connection & Discovery**: `detect_servers`, `test_connection`, `use_connection`, `list_profiles`, `server_status`
- **Databases**: `list_databases`, `create_database`, `alter_database`, `drop_database`, `use_database`, `database_info`
- **Schema / DDL**: `list_tables`, `describe_table`, `create_table`, `alter_table`, `drop_table`, `truncate_table`, `rename_table`, `copy_table`, `manage_index`, `manage_view`, `list_routines`
- **SQL & CRUD**: `query`, `explain_query`, `crud_select`, `crud_count`, `crud_insert`, `crud_update`, `crud_upsert`, `crud_delete`
- **SQL Files**: `sql_file_write`, `sql_file_read`, `sql_file_delete`, `sql_file_list`, `sql_file_execute`
- **Export & Import**: `export_database`, `export_table`, `export_query`, `import_file`

## Recommended Flow

1. **Discover & verify connection**: Call `detect_servers` or `test_connection` when unsure which local stack (XAMPP, Laragon, WAMP, MAMP, Homebrew) or port is running. Switch targets with `use_connection`.
2. **Inspect before changing**: Run `list_databases`, `use_database`, `list_tables`, and `describe_table` before running DDL or data mutations.
3. **Prefer structured & parameterized tools**: Use `crud_*` helpers and parameterized `query` calls instead of string-interpolated SQL.
4. **Confirm destructive operations**: Before `drop_database`, `drop_table`, `truncate_table`, `sql_file_delete`, or broad `crud_delete` / `crud_update`, verify the target database, table, and `WHERE` condition with the user.
5. **Back up before risky migrations**: Use `export_database` or `export_table` (pure JS — works without `mysqldump`) before destructive schema changes.
6. **Respect safety guards**: If `FABER_SQL_READ_ONLY=true` or `FABER_SQL_RESTRICT_PATHS=true` is enabled, explain the restriction clearly instead of trying to bypass it.
