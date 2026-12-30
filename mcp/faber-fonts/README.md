<p align="center">
  <img src="./icons/logo.svg" alt="Faber Fonts logo" width="64" height="64" />
</p>

<h1 align="center">Faber Fonts (<code>faber-fonts</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Typography & Font Asset MCP server: scans local `.woff2`/`.ttf`/`.otf` files, flags bloated unsubsetted fonts (>100 KB), and builds clean `@font-face` rules.
</p>

## Live Local MCP Tools
- `fonts_scan_assets`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-fonts/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
