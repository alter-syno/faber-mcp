<p align="center">
  <img src="./icons/logo.svg" alt="Faber OpenAPI logo" width="64" height="64" />
</p>

<h1 align="center">Faber OpenAPI (<code>faber-openapi</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local OpenAPI Client & Snippet MCP server: parses local OpenAPI/Swagger JSON specs, lists all routes/methods, and generates typed fetch/curl clients offline.
</p>

## Live Local MCP Tools
- `openapi_list_endpoints`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-openapi/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
