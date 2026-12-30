<p align="center">
  <img src="./icons/logo.svg" alt="Faber Deps logo" width="64" height="64" />
</p>

<h1 align="center">Faber Deps (<code>faber-deps</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Dependency & Security Auditor MCP server: inspects npm/bun/pnpm/pip/Cargo/Go manifests and lockfiles, flags vulnerabilities, outdated majors, and unused bloat.
</p>

## Live Local MCP Tools
- `deps_inspect_manifests`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-deps/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
