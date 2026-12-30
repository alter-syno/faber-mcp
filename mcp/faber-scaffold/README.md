<p align="center">
  <img src="./icons/logo.svg" alt="Faber Scaffold logo" width="64" height="64" />
</p>

<h1 align="center">Faber Scaffold (<code>faber-scaffold</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Project Hygiene & Blueprint MCP server: audits missing `README`, `LICENSE`, `.gitignore`, `.editorconfig`, `.env.example`, and CI files cleanly.
</p>

## Live Local MCP Tools
- `scaffold_audit_hygiene`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-scaffold/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
