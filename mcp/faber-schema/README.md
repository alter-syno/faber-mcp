<p align="center">
  <img src="./icons/logo.svg" alt="Faber Schema logo" width="64" height="64" />
</p>

<h1 align="center">Faber Schema (<code>faber-schema</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Schema Diff & Validator MCP server: discovers local OpenAPI/GraphQL/Prisma/JSON schemas, detects breaking field removals/type shifts, and validates payloads.
</p>

## Live Local MCP Tools
- `schema_find_files`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-schema/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
