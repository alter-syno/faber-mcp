<p align="center">
  <img src="./icons/logo.svg" alt="Faber Backup logo" width="64" height="64" />
</p>

<h1 align="center">Faber Backup (<code>faber-backup</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Project Snapshot & Checksum MCP server: computes SHA-256 file manifests, detects silent drift, and plans clean 3-2-1 backups before risky refactors.
</p>

## Live Local MCP Tools
- `backup_hash_manifest`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-backup/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
