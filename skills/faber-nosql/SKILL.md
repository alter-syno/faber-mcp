---
name: faber-nosql
description: Guide for using the Faber NoSQL MCP server (planned) to inspect and manage local MongoDB, Redis/Valkey, and document/key-value stores safely.
---

# Faber NoSQL — Agent Skill Guide (Planned)

> Note: `faber-nosql` is currently scaffolded in `mcp/faber-nosql/`. Use this guide once the server is built and installed.

## When to Use This Skill
- Discovering local MongoDB (`mongod`), Redis/Valkey, or Docker NoSQL containers
- Listing databases/collections and inferring document schemas from small samples
- Running safe, paginated reads/writes and aggregation pipelines
- Inspecting Redis keys, TTLs, queues, memory usage, and slowlogs

## Safety Rules
1. **Never use `KEYS *` on Redis** — always use paginated `SCAN` with a pattern and limit.
2. **Sample MongoDB collections** (e.g., 10–25 docs) to infer schema instead of loading whole collections.
3. **Confirm destructive actions** before dropping collections, deleting documents without a strict filter, or flushing Redis prefixes.
4. **Respect read-only guards** when `FABER_NOSQL_READ_ONLY=true` is enabled.
