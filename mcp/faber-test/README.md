<p align="center">
  <img src="./icons/logo.svg" alt="Faber Test logo" width="64" height="64" />
</p>

<h1 align="center">Faber Test (<code>faber-test</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Test Runner & Coverage MCP server: auto-detects Vitest/Jest/Pytest/Go/Cargo/Playwright, locates test files, triages failing assertions, and eliminates flaky tests.
</p>

## Live Local MCP Tools
- `test_detect_runner`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-test/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
