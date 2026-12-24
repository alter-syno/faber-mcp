<p align="center">
  <img src="./icons/logo.svg" alt="Faber SQL logo" width="64" height="64" />
</p>

<h1 align="center">Faber SQL</h1>

<p align="center">
  <strong>Open-Source Universal MCP Server for Local MySQL &amp; MariaDB</strong><br />
  Connect XAMPP, Laragon, WAMP, MAMP, Homebrew, or any MySQL/MariaDB server to every MCP-compatible AI coding agent — free, portable, and open source.
</p>

<p align="center">
  <img src="./icons/agents/antigravity.svg" alt="Antigravity" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/cursor-badge.svg" alt="Cursor" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/claude-code.svg" alt="Claude Code" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/codex.svg" alt="Codex CLI" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/gemini.svg" alt="Gemini CLI" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/windsurf-badge.svg" alt="Windsurf" width="32" height="32" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/copilot.svg" alt="GitHub Copilot" width="32" height="32" />
</p>

<p align="center">
  <a href="#one-command-install">Install</a> •
  <a href="#plugin-mode-all-in-one">Plugins</a> •
  <a href="#tools-39">Tools</a> •
  <a href="#supported-agents">Supported Agents</a> •
  <a href="#environment-variables">Config</a> •
  <a href="./CONTRIBUTING.md">Contributing</a> •
  <a href="./LICENSE">MIT License</a>
</p>

---

## Why Faber SQL?

AI coding agents are great at writing application code, but they usually cannot inspect, create, migrate, query, or export your local MySQL/MariaDB databases directly. **Faber SQL** bridges that gap with **39 ready-to-use MCP tools**:

- **Zero-config local stack detection** — Auto-detects **XAMPP**, **Laragon** (including multiple MySQL versions), **WAMP**, **MAMP**, **Homebrew**, and standalone MySQL/MariaDB installations.
- **Full SQL lifecycle** — Databases, tables, indexes, views, routines, raw SQL, parameterized queries, CRUD helpers, `.sql` file write/read/execute/delete, and pure-JS `.sql` / `.csv` / `.json` import & export (no `mysqldump` in `PATH` required).
- **Works with any MCP agent** — One-command installer for **Antigravity, Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI, Codex CLI, GitHub Copilot (VS Code), Cline, Roo Code, Devin, OpenCode, Continue, Zed**, and custom configs.
- **Safe when you need it** — Optional `FABER_SQL_READ_ONLY=true` and `FABER_SQL_RESTRICT_PATHS=true` guards.
- **Free & open source** — MIT licensed for all developers, students, and builders.

---

## One-Command Install

### Windows (PowerShell)

```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-sql/main/install.ps1 | iex
```

### macOS & Linux

```bash
curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-sql/main/install.sh | bash
```

### Non-Interactive Flags (Install / Update / Uninstall)

**Windows (PowerShell):**

```powershell
.\install.ps1 -Action install -Agent antigravity -Yes
.\install.ps1 -Action install -Agent all -DbPort 3306 -DbUser root -Yes
.\install.ps1 -Action update -Agent cursor -Yes
.\install.ps1 -Action uninstall -Agent cursor -Yes
.\install.ps1 -Action install -Agent copilot -DryRun
```

**macOS & Linux:**

```bash
./install.sh --install --agent claude-code --yes
./install.sh --install --agent all --port 3306 --user root --yes
./install.sh --update --agent cursor --yes
./install.sh --uninstall --agent cursor --yes
./install.sh --install --agent devin --dry-run
```

> Both installers safely merge or remove only the `faber-sql` entry and preserve all of your other MCP servers.

---

## Plugin Mode (All-in-One)

Faber SQL also ships as an **all-in-one plugin** bundling the MCP config, a shared skill ([`skills/faber-sql/SKILL.md`](./skills/faber-sql/SKILL.md)), and plugin rules ([`rules/AGENTS.md`](./rules/AGENTS.md)) so it works cleanly in plugin-capable agents:

| Agent | Manifest | Install |
| :--- | :--- | :--- |
| **Antigravity** | [`plugin.json`](./plugin.json), [`mcp_config.json`](./mcp_config.json) | Default when selecting Antigravity in `install.ps1` / `install.sh` (installs to `~/.gemini/config/plugins/faber-sql` and removes any duplicate standalone entry) |
| **Claude Code** | [`.claude-plugin/plugin.json`](./.claude-plugin/plugin.json), [`.mcp.json`](./.mcp.json) | Point Claude Code plugin loader to this repo after running `npm run build` |
| **Cursor** | [`.cursor-plugin/plugin.json`](./.cursor-plugin/plugin.json), [`.mcp.json`](./.mcp.json) | Load this repo as a Cursor plugin after running `npm run build` |
| **Gemini CLI** | [`gemini-extension.json`](./gemini-extension.json) | `gemini extensions install https://github.com/alter-syno/faber-sql` (after building `dist/`) |

---

## Supported Agents

| Agent / IDE / CLI | Flag | Default Config File | Template |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `antigravity` | `~/.gemini/config/mcp_config.json` | [antigravity.json](./configs/antigravity.json) |
| **Claude Code** | `claude-code` | `~/.claude.json` | [claude-code.json](./configs/claude-code.json) |
| **Claude Desktop** | `claude-desktop` | `%APPDATA%/Claude/claude_desktop_config.json` | [claude-desktop.json](./configs/claude-desktop.json) |
| **Cursor** | `cursor` | `~/.cursor/mcp.json` | [cursor.json](./configs/cursor.json) |
| **Windsurf** | `windsurf` | `~/.codeium/windsurf/mcp_config.json` | [windsurf.json](./configs/windsurf.json) |
| **Gemini CLI** | `gemini` | `~/.gemini/settings.json` | [gemini-cli.json](./configs/gemini-cli.json) |
| **OpenAI Codex CLI** | `codex` | `~/.codex/config.toml` | [codex.toml](./configs/codex.toml) |
| **GitHub Copilot (VS Code)** | `copilot` | `Code/User/mcp.json` (or `.vscode/mcp.json`) | [copilot-vscode.json](./configs/copilot-vscode.json) |
| **Cline** | `cline` | `saoudrizwan.claude-dev/settings/cline_mcp_settings.json` | [cline.json](./configs/cline.json) |
| **Roo Code** | `roo-code` | `rooveterinaryinc.roo-cline/settings/mcp_settings.json` | [roo-code.json](./configs/roo-code.json) |
| **Devin (IDE / CLI)** | `devin` | `~/.codeium/windsurf/mcp_config.json` (IDE/Cascade) & `%APPDATA%/devin/mcp_config.json` or `~/.config/devin/mcp_config.json` (CLI) | [devin.json](./configs/devin.json) |
| **OpenCode** | `opencode` | `~/.config/opencode/opencode.json` | [opencode.json](./configs/opencode.json) |
| **Continue** | `continue` | `~/.continue/config.json` | [continue.json](./configs/continue.json) |
| **Zed** | `zed` | `~/.config/zed/settings.json` | [zed.json](./configs/zed.json) |
| **Any Other MCP Agent** | `custom` | Pass `--config <path>` / `-ConfigPath <path>` | — |

> **Note on Devin:** Devin Local / CLI uses standard `mcpServers` JSON over stdio and works directly with local XAMPP/Laragon. Devin Cloud runs in a remote sandbox and cannot reach `127.0.0.1:3306` on your computer unless you connect to a remote database or tunnel.

---

## How to Use

1. **Start your local database** (XAMPP, Laragon, WAMP, MAMP, or standalone MySQL/MariaDB).
2. **Install & register Faber SQL** with the one-command installer above (or copy the template from `configs/` and replace `/path/to/faber-sql/dist/index.js` with your actual install path).
3. **Restart your AI agent** so it loads all 39 `faber-sql` tools.
4. **Talk to your agent in plain English:**
   - *"Detect which local MySQL servers are installed and running on my machine."* → calls `detect_servers`
   - *"Create a database called `shop_db` and add `users` and `orders` tables with a foreign key."* → calls `create_database`, `create_table`
   - *"Insert 5 sample users and show me the table."* → calls `crud_insert`, `crud_select`
   - *"Update Bob's role to admin and count how many admins exist."* → calls `crud_update`, `crud_count`
   - *"Write a migration file `001_init.sql` and run it on `shop_db`."* → calls `sql_file_write`, `sql_file_execute`
   - *"Export `shop_db` as a `.sql` backup and export `users` as `.csv`."* → calls `export_database`, `export_table`
   - *"Switch connection from XAMPP to Laragon on port 3306."* → calls `use_connection`
   - *"Delete `temp_seed.sql`."* → calls `sql_file_delete`

---

## Tools (39)

| Category | Tools |
| :--- | :--- |
| **Connection & Discovery** | `detect_servers`, `test_connection`, `use_connection`, `list_profiles`, `server_status` |
| **Databases** | `list_databases`, `create_database`, `alter_database`, `drop_database`, `use_database`, `database_info` |
| **Schema / DDL** | `list_tables`, `describe_table`, `create_table`, `alter_table`, `drop_table`, `truncate_table`, `rename_table`, `copy_table`, `manage_index`, `manage_view`, `list_routines` |
| **SQL & CRUD** | `query`, `explain_query`, `crud_select`, `crud_count`, `crud_insert`, `crud_update`, `crud_upsert`, `crud_delete` |
| **SQL File Management** | `sql_file_write`, `sql_file_read`, `sql_file_delete`, `sql_file_list`, `sql_file_execute` |
| **Export & Import** | `export_database`, `export_table`, `export_query`, `import_file` |

---

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `FABER_SQL_HOST` | `127.0.0.1` | MySQL / MariaDB host |
| `FABER_SQL_PORT` | `3306` | TCP port (`3306` for XAMPP/Laragon, `8889` for MAMP) |
| `FABER_SQL_USER` | `root` | Database username |
| `FABER_SQL_PASSWORD` | `""` | Database password |
| `FABER_SQL_DATABASE` | *(none)* | Default database on startup |
| `FABER_SQL_SOCKET` | *(none)* | Optional Unix socket path (macOS/Linux) |
| `FABER_SQL_DIR` | `./sql-files` | Base directory for relative `sql_file_*` paths |
| `FABER_SQL_EXPORT_DIR` | `./exports` | Base directory for relative `export_*` / `import_file` paths |
| `FABER_SQL_READ_ONLY` | `false` | Block write/DDL statements when `true` |
| `FABER_SQL_MAX_ROWS` | `1000` | Default row cap returned by `query` |
| `FABER_SQL_MULTI_STATEMENTS` | `true` | Enable multi-statement SQL execution |
| `FABER_SQL_RESTRICT_PATHS` | `false` | Confine file ops to allowed roots when `true` |
| `FABER_SQL_ALLOWED_ROOTS` | *(none)* | Extra allowed roots (OS path delimiter separated) |

---

## Local Development

```bash
git clone https://github.com/alter-syno/faber-sql.git
cd faber-sql
bun install   # or npm install
npm run build
npm run smoke
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a PR.

## License

Free and open source under the [MIT License](./LICENSE).
