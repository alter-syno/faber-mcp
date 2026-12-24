---
name: faber-ports
description: Inspect listening local ports, PIDs, and common dev services (MySQL, Postgres, Redis, MongoDB, Vite, Next.js, Mailpit) via the faber-ports MCP server, with confirm-first process termination.
---

# Faber Ports — Agent Skill Guide

Use `faber-ports` MCP tools instead of running raw `netstat`/`lsof`/`taskkill` shell commands.

## Tools
- `dev_ports_summary` — probe common dev ports (`80`, `443`, `1025`, `3000`, `3306`, `4200`, `5173`, `5432`, `6379`, `8000`, `8025`, `8080`, `27017`).
- `port_check` — check whether a specific TCP port is listening on localhost.
- `port_owner` — inspect which OS process / PID holds a port.
- `process_kill` (**risky — `confirm: true`**) — terminate a local process by PID.

## Recommended Workflow
1. Run `dev_ports_summary` first when a local service fails to bind or connect.
2. Run `port_owner` to identify the exact PID before suggesting a kill.
3. **Always show the port, PID, and process line and ask the user for approval** before calling `process_kill` with `confirm: true`.
4. After freeing the port, re-check with `port_check`.
