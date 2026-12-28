<p align="center">
  <img src="../icons/logo.svg" alt="Faber MCP Gateway" width="64" height="64" />
</p>

<h1 align="center">Faber MCP — Remote HTTPS Gateway (<code>server/</code>)</h1>

<p align="center">
  Expose <strong>133 web-accessible Faber skills</strong> across <strong>Faber Student (9)</strong>, <strong>Faber Teacher (6)</strong>, <strong>Faber Work &amp; Gov (13)</strong>, <strong>Faber Finance (10)</strong>, <strong>Faber Creator (10)</strong>, <strong>Faber Legal Plain (10)</strong>, <strong>Faber Health Info (10)</strong>, <strong>Faber Accessibility (10)</strong>, <strong>Faber Translate (10)</strong>, <strong>Faber Studio (11)</strong>, and <strong>Dev / Web / QA / Design (34, incl. <code>faber-literal</code> &amp; <code>faber-browser</code> Web Relay)</strong> over a single <strong>Streamable HTTP</strong> endpoint (<code>/mcp</code>) — created by <strong>alter-syno</strong> (MIT).
  Local-PC skills that require your computer's folders, daemons, ports, Docker, or <code>.env</code> files are intentionally excluded.
</p>

---

## Endpoints

| Endpoint | Purpose |
| :--- | :--- |
| `ALL /mcp` | All-in-one **hub** endpoint: **3 strict skill-router tools** (`list_skills`, `search_skills`, `get_skill`) + **133 MCP Prompts** (browser visits redirect to `https://fabermcp.vercel.app/connect`) |
| `ALL /mcp/<skill-name>` | **Isolated per-skill** endpoint (e.g. `/mcp/faber-browser?token=<PAIRING_CODE>`, `/mcp/faber-studio`, `/mcp/faber-finance`, `/mcp/faber-creator`, `/mcp/faber-legal-plain`, `/mcp/faber-health-info`, `/mcp/faber-accessibility`, `/mcp/faber-translate`, `/mcp/faber-literal`) — exposes only that 1 skill, its prompt, and matching helper tool(s) |
| `WS /ws/browser?token=<PAIRING_CODE>` | Built-in zero-storage **Web Relay** fallback (set `FABER_BROWSER_RELAY_URL` to offload to dedicated [`faber-browser-server/`](../faber-browser-server/README.md)) |
| `GET /skills` | JSON directory listing all 133 web-accessible per-skill MCP URLs |
| `GET /logo.svg` / `GET /logo.png` / `GET /favicon.ico` | Public Faber MCP SVG & 256×256 PNG logo (also embedded in MCP `serverInfo.icons`) |
| `GET /health` | Health check returning web-only skills loaded (`133`), `hubToolsCount: 3`, anonymous aggregate `analytics` + live latency/uptime `benchmarks`, `agentBenchmarks`, excluded local skills, and compatibility info (public UI: `https://fabermcp.vercel.app/health`) |
| `GET /.well-known/oauth-protected-resource` | OAuth/resource metadata discovery for web connectors |

---

## Privacy & Optional Anonymous Analytics

When `MONGODB_URI` is configured on the server, Faber MCP stores **only anonymous aggregate counts** (`date`, `endpoint`, `tool`, `skill`, coarse `client` label, `count` via `$inc` upsert in `faber_mcp.usage_stats`). It **never** stores user prompts, messages, tool outputs, usernames, emails, IP addresses, raw `User-Agent` strings, or auth tokens. Live totals and speed benchmarks appear on `https://fabermcp.vercel.app/health`.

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
