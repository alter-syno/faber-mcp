---
name: faber-seed
description: Guide for using the Faber Seed MCP server (planned) to snapshot, restore, diff, anonymize, and seed local databases with realistic fake data.
---

# Faber Seed — Agent Skill Guide (Planned)

> Note: `faber-seed` is currently scaffolded in `mcp/faber-seed/`. Use this guide once the server is built and installed.

## When to Use This Skill
- Creating snapshots before running risky migrations
- Generating realistic, deterministic fake data from table/collection schemas
- Diffing two local database schemas to catch missing columns or indexes
- Anonymizing dumps (scrubbing emails, tokens, PII) before local testing

## Safety Rules
1. **Local databases only** — verify the host is local (`127.0.0.1` / `localhost` / local socket) before seeding or restoring.
2. **Confirm before restoring or overwriting** an existing database snapshot.
3. **Never seed production credentials or real PII** into sample fixtures.
