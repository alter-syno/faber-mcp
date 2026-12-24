# Faber SQL Plugin Rules

When working with local MySQL or MariaDB databases via `faber-sql`:

- Prefer `faber-sql` MCP tools over shelling out to `mysql` or `mysqldump`.
- Call `detect_servers` or `test_connection` if a connection fails or the active local stack/port is unknown.
- Inspect the current database and table schema (`list_databases`, `list_tables`, `describe_table`) before running DDL or data changes.
- Use parameterized `query` calls or the `crud_*` helpers to avoid SQL injection and quoting bugs.
- Double-check target names and `WHERE` clauses before running destructive operations (`drop_database`, `drop_table`, `truncate_table`, `crud_delete`, `sql_file_delete`), and take a backup with `export_database` or `export_table` when appropriate.
- Respect `FABER_SQL_READ_ONLY` and `FABER_SQL_RESTRICT_PATHS` settings when enabled.
