<p align="center">
  <img src="./icons/logo.svg" alt="Faber Mock logo" width="64" height="64" />
</p>

<h1 align="center">Faber Mock (<code>faber-mock</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Mock API & Webhook Replay MCP server: discovers local OpenAPI/JSON specs, designs deterministic mock servers, and tests error/timeout resilience offline.
</p>

## Live Local MCP Tools
- `mock_scan_specs`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-mock/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
