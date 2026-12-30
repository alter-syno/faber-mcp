<p align="center">
  <img src="./icons/logo.svg" alt="Faber i18n logo" width="64" height="64" />
</p>

<h1 align="center">Faber i18n (<code>faber-i18n</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Translation Key Auditor MCP server: compares `locales/*.json` against your base locale to catch missing keys, dead keys, and placeholder bugs offline.
</p>

## Live Local MCP Tools
- `i18n_audit_locales`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-i18n/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
