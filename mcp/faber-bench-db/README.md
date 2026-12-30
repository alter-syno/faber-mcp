<p align="center">
  <img src="./icons/logo.svg" alt="Faber Bench DB logo" width="64" height="64" />
</p>

<h1 align="center">Faber Bench DB (<code>faber-bench-db</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local SQL Query-Plan & Index Bench MCP server: lints SQL anti-patterns, guides safe `EXPLAIN ANALYZE` benchmarking, and designs covering/composite indexes.
</p>

## Live Local MCP Tools
- `bench_db_analyze_sql`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-bench-db/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
