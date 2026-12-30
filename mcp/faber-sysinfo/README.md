<p align="center">
  <img src="./icons/logo.svg" alt="Faber SysInfo logo" width="64" height="64" />
</p>

<h1 align="center">Faber SysInfo (<code>faber-sysinfo</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local System & Dev-Runtime MCP server: reports OS, CPU/RAM, installed Node/Bun/Python/Go/Rust/Docker/Git versions, and guides safe disk-cache cleanup.
</p>

## Live Local MCP Tools
- `sysinfo_summary`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-sysinfo/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
