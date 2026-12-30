<p align="center">
  <img src="./icons/logo.svg" alt="Faber Perf logo" width="64" height="64" />
</p>

<h1 align="center">Faber Perf (<code>faber-perf</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Benchmark & Profiler MCP server: benchmarks localhost HTTP endpoints (`min/p50/p95/max` ms), guides CPU/heap profiling, and isolates real bottlenecks.
</p>

## Live Local MCP Tools
- `perf_http_bench`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-perf/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
