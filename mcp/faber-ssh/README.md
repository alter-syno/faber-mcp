<p align="center">
  <img src="./icons/logo.svg" alt="Faber SSH logo" width="64" height="64" />
</p>

<h1 align="center">Faber SSH (<code>faber-ssh</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local SSH & Remote Diagnostics MCP server: lists `~/.ssh/config` host aliases safely and guides zero-risk remote disk/RAM/port/log checks.
</p>

## Live Local MCP Tools
- `ssh_list_config_hosts`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-ssh/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
