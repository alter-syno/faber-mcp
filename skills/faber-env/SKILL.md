---
name: faber-env
description: Guide for using the Faber Env MCP server (planned) to safely audit, diff, sync, and validate local .env files without leaking secret values into LLM context.
---

# Faber Env — Agent Skill Guide (Planned)

> Note: `faber-env` is currently scaffolded in `mcp/faber-env/`. Use this guide once the server is built and installed.

## When to Use This Skill
- Comparing `.env`, `.env.local`, and `.env.example` across repos or monorepos
- Finding missing or unused environment variable references in source code
- Checking `.gitignore` coverage so secrets are never accidentally committed

## Critical Safety Rules
1. **Mask secret values by default** — report key names, presence/absence, and type/length only.
2. **Never paste raw API keys, passwords, or tokens** into chat output or generated docs.
3. **Confirm `.gitignore` safety** before creating or updating any `.env*` file (except `.env.example`).
