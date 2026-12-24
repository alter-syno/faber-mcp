---
name: faber-logs
description: Discover, tail, filter, group repeated errors, and safely truncate local .log and .jsonl files using the faber-logs MCP server.
---

# Faber Logs — Agent Skill Guide

Use `faber-logs` for fast, low-token log triage across Node, Python, PHP/Laravel, Spring Boot, .NET, and web servers.

## Tools
- `logs_discover` — find `.log` and `.jsonl` files in the project.
- `logs_tail` — read the last N lines (default 50, max 300) without loading whole log files.
- `logs_filter` — filter lines matching a keyword or severity (`ERROR`, `WARN`, `INFO`).
- `logs_group_errors` — collapse repeated timestamped errors and rank by frequency.
- `logs_truncate` (**risky — `confirm: true`**) — clear a log file.

## Recommended Workflow
1. Run `logs_discover` first when the log path isn't specified.
2. Prefer `logs_group_errors` and `logs_tail` over reading giant raw log files.
3. Present root-cause hypotheses ordered by error frequency.
4. Ask the user for confirmation before calling `logs_truncate` with `confirm: true`.
