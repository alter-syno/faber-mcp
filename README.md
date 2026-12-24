<p align="center">
  <img src="./icons/logo.svg" alt="Faber MCP logo" width="68" height="68" />
</p>

<h1 align="center">Faber MCP</h1>

<p align="center">
  <strong>Open-Source Suite of Zero-Config Local MCP Servers</strong><br />
  One centralized, selectable installer for local SQL databases, NoSQL stores, HTTP APIs, <code>.env</code> secrets, and seed/snapshot tools across every MCP-compatible AI coding agent.
</p>

<p align="center">
  <img src="./icons/agents/antigravity.svg" alt="Antigravity" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/cursor-badge.svg" alt="Cursor" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/claude-code.svg" alt="Claude Code" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/codex.svg" alt="Codex CLI" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/gemini.svg" alt="Gemini CLI" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/windsurf-badge.svg" alt="Windsurf" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/copilot.svg" alt="GitHub Copilot" width="30" height="30" />
</p>

<p align="center">
  <a href="#centralized-installer">Install</a> •
  <a href="#packages">Packages</a> •
  <a href="#skills-rules--prompts">Skills &amp; Prompts</a> •
  <a href="#supported-agents">Supported Agents</a> •
  <a href="#development">Development</a> •
  <a href="./CONTRIBUTING.md">Contributing</a> •
  <a href="./LICENSE">MIT License</a>
</p>

---

## Centralized Installer

Run one command to interactively pick **which Faber MCP server(s)** and **which AI agent(s)** to install, update, or uninstall.

### Windows (PowerShell)

```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```

### macOS & Linux

```bash
curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash
```

### Non-Interactive Flags

**Windows (PowerShell):**

```powershell
.\install.ps1 -Action install -Servers faber-sql -Agent antigravity -Yes
.\install.ps1 -Action install -Servers sql,env -Agent cursor,claude-code -DryRun
.\install.ps1 -Action install -Servers faber-sql -Agent all -DbPort 3306 -DbUser root -Yes
.\install.ps1 -Action update -Servers all -Agent cursor -Yes
.\install.ps1 -Action uninstall -Servers faber-sql -Agent cursor -Yes
```

**macOS & Linux:**

```bash
./install.sh --install --servers faber-sql --agent antigravity --yes
./install.sh --install --servers sql,env --agent cursor,claude-code --dry-run
./install.sh --install --servers faber-sql --agent all --port 3306 --user root --yes
./install.sh --update --servers all --agent cursor --yes
./install.sh --uninstall --servers faber-sql --agent cursor --yes
```

> Both installers safely merge or remove **only** the selected `faber-*` entries and preserve all of your other MCP servers.

---

## Packages

| Logo | Server | Status | Description |
| :---: | :--- | :---: | :--- |
| <img src="./mcp/faber-sql/icons/logo.svg" alt="Faber SQL" width="36" height="36" /> | **[`faber-sql`](./mcp/faber-sql/README.md)** | Ready (MySQL/MariaDB)<br />Planned: Postgres, SQLite | Universal local SQL MCP server (XAMPP, Laragon, WAMP, MAMP, Homebrew, standalone). Expanding to PostgreSQL & SQLite. |
| <img src="./mcp/faber-nosql/icons/logo.svg" alt="Faber NoSQL" width="36" height="36" /> | **[`faber-nosql`](./mcp/faber-nosql/README.md)** | Ready (v1) | Local NoSQL MCP server — MongoDB/Redis/Valkey auto-detection, pure-JS Redis RESP client, and local JSON document/KV store with schema inference. |
| <img src="./mcp/faber-api/icons/logo.svg" alt="Faber API" width="36" height="36" /> | **[`faber-api`](./mcp/faber-api/README.md)** | Ready (v1) | Local HTTP / REST / GraphQL endpoint tester, route discovery, latency checks, and JSON schema diff. |
| <img src="./mcp/faber-env/icons/logo.svg" alt="Faber Env" width="36" height="36" /> | **[`faber-env`](./mcp/faber-env/README.md)** | Ready (v1) | Safe local `.env` & secrets manager — masked reads, diff, sync, code audit, and `.gitignore` checks. |
| <img src="./mcp/faber-seed/icons/logo.svg" alt="Faber Seed" width="36" height="36" /> | **[`faber-seed`](./mcp/faber-seed/README.md)** | Ready (v1) | Local DB backup, snapshot/restore, schema diff, PII anonymization, and deterministic fake data generator. |

---

## Skills, Rules & Prompts

Everything an AI agent (or human developer) needs lives centrally at the repo root:

- **[`PROMPTS.md`](./PROMPTS.md)** — Ready-to-use copy-paste prompts for every Faber MCP server.
- **[`AGENTS.md`](./AGENTS.md)** — Clear repository guide for AI coding agents editing this monorepo.
- **[`rules/AGENTS.md`](./rules/AGENTS.md)** — Runtime safety and usage rules bundled with plugin installs.
- **[`skills/`](./skills/)** — Detailed step-by-step skill guides:
  - [`skills/faber-sql/SKILL.md`](./skills/faber-sql/SKILL.md)
  - [`skills/faber-nosql/SKILL.md`](./skills/faber-nosql/SKILL.md)
  - [`skills/faber-api/SKILL.md`](./skills/faber-api/SKILL.md)
  - [`skills/faber-env/SKILL.md`](./skills/faber-env/SKILL.md)
  - [`skills/faber-seed/SKILL.md`](./skills/faber-seed/SKILL.md)

---

## Supported Agents

| Agent / IDE / CLI | Flag | Default Config File | Template |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `antigravity` | `~/.gemini/config/plugins/faber-mcp/mcp_config.json` | [antigravity.json](./configs/antigravity.json) |
| **Claude Code** | `claude-code` | `~/.claude.json` | [claude-code.json](./configs/claude-code.json) |
| **Claude Desktop** | `claude-desktop` | `%APPDATA%/Claude/claude_desktop_config.json` | [claude-desktop.json](./configs/claude-desktop.json) |
| **Cursor** | `cursor` | `~/.cursor/mcp.json` | [cursor.json](./configs/cursor.json) |
| **Windsurf** | `windsurf` | `~/.codeium/windsurf/mcp_config.json` | [windsurf.json](./configs/windsurf.json) |
| **Gemini CLI** | `gemini` | `~/.gemini/settings.json` | [gemini-cli.json](./configs/gemini-cli.json) |
| **OpenAI Codex CLI** | `codex` | `~/.codex/config.toml` | [codex.toml](./configs/codex.toml) |
| **GitHub Copilot (VS Code)** | `copilot` | `Code/User/mcp.json` | [copilot-vscode.json](./configs/copilot-vscode.json) |
| **Cline** | `cline` | `saoudrizwan.claude-dev/settings/cline_mcp_settings.json` | [cline.json](./configs/cline.json) |
| **Roo Code** | `roo-code` | `rooveterinaryinc.roo-cline/settings/mcp_settings.json` | [roo-code.json](./configs/roo-code.json) |
| **Devin (IDE / CLI)** | `devin` | `%APPDATA%/devin/mcp_config.json` & Windsurf config | [devin.json](./configs/devin.json) |
| **OpenCode** | `opencode` | `~/.config/opencode/opencode.json` | [opencode.json](./configs/opencode.json) |
| **Continue** | `continue` | `~/.continue/config.json` | [continue.json](./configs/continue.json) |
| **Zed** | `zed` | `~/.config/zed/settings.json` | [zed.json](./configs/zed.json) |
| **Any Other MCP Agent** | `custom` | Pass `--config <path>` / `-ConfigPath <path>` | — |

---

## Development

```bash
git clone https://github.com/alter-syno/faber-mcp.git
cd faber-mcp

# Build & smoke-test faber-sql
npm run build:sql
npm run smoke:sql
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a PR.

## License

Free and open source under the [MIT License](./LICENSE).
