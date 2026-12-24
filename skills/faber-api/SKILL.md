---
name: faber-api
description: Guide for using the Faber API MCP server (planned) to test, inspect, and validate local HTTP, REST, and GraphQL endpoints cleanly.
---

# Faber API — Agent Skill Guide (Planned)

> Note: `faber-api` is currently scaffolded in `mcp/faber-api/`. Use this guide once the server is built and installed.

## When to Use This Skill
- Sending GET/POST/PUT/PATCH/DELETE or GraphQL requests to local servers
- Discovering routes from Express, Next.js, Laravel, FastAPI, or OpenAPI specs
- Diffing response schemas and checking endpoint latency

## Safety Rules
1. **Target local/approved endpoints** — confirm before hitting external or production APIs.
2. **Never echo secret tokens or Authorization headers** verbatim in chat responses.
3. **Summarize large JSON payloads** instead of dumping huge response bodies.
