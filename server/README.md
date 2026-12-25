<p align="center">
  <img src="../icons/logo.svg" alt="Faber MCP Gateway" width="64" height="64" />
</p>

<h1 align="center">Faber MCP — Remote HTTPS Gateway (<code>server/</code>)</h1>

<p align="center">
  Expose <strong>32 web-accessible Faber skills</strong> and stateless tools over a single <strong>Streamable HTTP</strong> endpoint (<code>/mcp</code>) — works on <strong>Render (free HTTPS)</strong> <em>and</em> locally via <strong>Cloudflare Tunnel</strong>.
  Local-PC skills that require your computer's folders, daemons, ports, Docker, or <code>.env</code> files are intentionally excluded.
</p>

---

## Endpoints

| Endpoint | Purpose |
| :--- | :--- |
| `ALL /mcp` | Clean **hub** endpoint: **3 strict skill-router tools** (`list_skills`, `search_skills`, `get_skill`) + **32 MCP Prompts** |
| `ALL /mcp/<skill-name>` | **Isolated per-skill** endpoint (e.g. `/mcp/faber-brevo`, `/mcp/faber-qa-design`) — exposes only that 1 skill, its prompt, and its matching helper tool (if any) |
| `GET /skills` | JSON directory listing all 32 web-accessible per-skill MCP URLs |
| `GET /logo.svg` / `GET /logo.png` / `GET /favicon.ico` | Public Faber MCP SVG & 256×256 PNG logo (also embedded in MCP `serverInfo.icons`) |
| `GET /health` | Health check returning web-only skills loaded (`32`), `hubToolsCount: 3`, excluded local skills, logo URLs, and compatibility info |
| `GET /.well-known/oauth-protected-resource` | OAuth/resource metadata discovery for web connectors |

---

## Web-Only Scope (Excluded Local-PC Skills)

This remote gateway only exposes skills usable in website / web-chat contexts. The following **12 local-PC skills** stay local-only (via `install.ps1` / `install.sh` stdio MCP servers):

`faber-api`, `faber-docker`, `faber-env`, `faber-logs`, `faber-mail`, `faber-migrate`, `faber-nosql`, `faber-ports`, `faber-run-dev`, `faber-seed`, `faber-sql`, `secret-injector`.

---

## Option A — Run Locally + HTTPS Tunnel (Cloudflare Tunnel)

```bash
cd server
bun install && bun run build
```

**Windows (PowerShell):**
```powershell
.\start-tunnel.ps1
```

**macOS / Linux:**
```bash
chmod +x start-tunnel.sh && ./start-tunnel.sh
```

Copy the generated `https://something.trycloudflare.com` URL and append **`/mcp`**:
```text
https://something.trycloudflare.com/mcp
```

---

## Option B — Deploy Online Free on Render

1. Push this repo to GitHub.
2. In Render, click **New → Blueprint** (or **New → Web Service** using `server/render.yaml` / `server/Dockerfile`).
3. Optional: set `FABER_SERVER_TOKEN` in Render env vars to require `Authorization: Bearer <token>`.
4. Your public endpoint will be:
```text
https://fabermcp.onrender.com/mcp
```

---

## Connect to Any MCP-Compatible AI Web App or Client

| Platform | Where to Paste `https://<your-url>/mcp` |
| :--- | :--- |
| **Claude Web** | `claude.ai/plugins` → **Add custom connector** → paste `Server URL` |
| **ChatGPT Web** | `chatgpt.com/plugins` → **Add custom MCP server** → paste `Server URL` (or use Tunnel) |
| **Gemini Web** | `gemini.google.com/customize/connectors` → **+ Custom** → paste `MCP Server URL` |
| **Cursor** | `~/.cursor/mcp.json` → `{ "url": "https://<your-url>/mcp" }` |
| **Windsurf / Devin** | `mcp_config.json` → `{ "serverUrl": "https://<your-url>/mcp" }` |
| **OpenCode** | `opencode.json` → `{ "type": "remote", "url": "https://<your-url>/mcp" }` |
| **VS Code Copilot** | `.vscode/mcp.json` → `{ "type": "http", "url": "https://<your-url>/mcp" }` |
| **Cline / Roo Code / Continue / Zed** | Add as HTTP / Streamable HTTP MCP server URL |
| **n8n / Zapier / LangChain / CrewAI** | Use MCP Client node/adapter with Streamable HTTP URL |

> **Security tip:** Set `FABER_SERVER_TOKEN` in `.env` (or Render Environment Variables) when hosting publicly so only authorized clients can call `/mcp`.
