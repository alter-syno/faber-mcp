<p align="center">
  <img src="./icons/logo.svg" alt="Faber AST logo" width="64" height="64" />
</p>

<h1 align="center">Faber AST (<code>faber-ast</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Codebase AST & Dead-Code MCP server: scans TS/JS/Python/Go/Rust files for size hotspots, export counts, circular dependencies, and refactor plans.
</p>

## Live Local MCP Tools
- `ast_scan_files`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-ast/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
