<p align="center">
  <img src="./icons/logo.svg" alt="Faber Diff logo" width="64" height="64" />
</p>

<h1 align="center">Faber Diff (<code>faber-diff</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Config & JSON Diff MCP server: structurally compares two local JSON configs (added, removed, changed keys) while masking secret values automatically.
</p>

## Live Local MCP Tools
- `diff_json_keys`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-diff/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
