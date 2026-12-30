<p align="center">
  <img src="./icons/logo.svg" alt="Faber Cert logo" width="64" height="64" />
</p>

<h1 align="center">Faber Cert (<code>faber-cert</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local HTTPS & Dev Cert MCP server: inspects TLS certificate chains, SANs, and expiry countdowns via Node TLS, and guides clean `mkcert` local HTTPS setup.
</p>

## Live Local MCP Tools
- `cert_inspect_host`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-cert/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
