# AGENTS.md — Faber MCP Guide for AI Coding Agents

This file tells AI coding agents how the **Faber MCP** monorepo (**29 MCP servers**, **42 skills**) is organized, how to make changes safely, and how to use the suite correctly.

---

## 1. Repository Layout

```text
faber-mcp/
├── install.ps1             # Centralized, selectable installer (Windows PowerShell 5.1+ / 7+)
├── install.sh              # Centralized, selectable installer (macOS / Linux)
├── configs/                # MCP JSON/TOML templates for all 14 supported agents
├── plugin.json             # Root Antigravity all-in-one plugin manifest
├── .claude-plugin/         # Claude Code plugin manifest
├── .cursor-plugin/         # Cursor plugin manifest
├── gemini-extension.json   # Gemini CLI extension manifest
├── rules/
│   └── AGENTS.md           # Runtime safety, confirm-first & skill-routing rules
├── skills/                 # 41 bundled skills (24 MCP skills + 10 workflow + 7 web builders)
├── PROMPTS.md              # Ready-to-use prompt library covering all 28 MCP servers
├── CHANGELOG.md            # Versioned release notes
├── icons/
│   ├── logo.svg            # Faber MCP master logo
│   └── agents/             # Supported AI agent badges
└── mcp/                    # 28 self-contained TypeScript ESM MCP server packages
```

---

## 2. MCP Server Packages (29)

| Group | Packages |
| :--- | :--- |
| **Databases & Seeding (4)** | `faber-sql` (MySQL/MariaDB/Postgres/SQLite), `faber-nosql` (MongoDB Compass/`mongosh`, Redis/Valkey, KV/Doc), `faber-migrate`, `faber-seed` (DB, logs, test fixtures, snapshots, anonymizer) |
| **Quality Assurance & Code Health (5)** | `faber-qa-design`, `faber-qa-server`, `faber-qa-database`, `faber-anti-slop`, `faber-clean-code` |
| **Architecture, Web, Dev & Deploy (7)** | `faber-mvc`, `faber-web`, `faber-wind`, `faber-utility`, `faber-documentation`, `faber-run-dev`, `faber-deploy` |
| **Media, Email, Auth & API (5)** | `faber-cloudinary`, `faber-brevo`, `faber-mail`, `faber-auth`, `faber-api` |
| **Local Runtime, Env & Workflow (8)** | `faber-env`, `faber-ports`, `faber-docker`, `faber-logs`, `faber-assets`, `faber-motion`, `faber-optimizer`, `faber-phase` |

---

## 3. Core Principles for Every Package

- **Zero-config local discovery**: Auto-detect local stacks (XAMPP, Laragon, WAMP, MAMP, Homebrew, Docker, standalone) before asking the user for paths or ports.
- **Strict TypeScript ESM**: Source in `mcp/<server>/src/`, compiled output in `mcp/<server>/dist/`, smoke test in `src/test/smoke.ts`.
- **Safe by default**: Confirm-first flags (`confirm: true`, `confirmExternal: true`, `userConfirmed: true`, `approved: true`, `confirmWrite: true`) on risky/destructive actions; secret masking in `.env`, auth, and connection tools.
- **Consistent branding**: Every package keeps `mcp/<server>/icons/logo.svg` using the dark rounded square (`#111113`), border (`#27272A`), white strokes (`#F4F4F5`), and colored top-right diamond spark.
- **Per-package skills**: Matching skills live in both root `skills/` and `mcp/<server>/skills/`.

---

## 4. Workflow When Editing This Repo

1. Run `bun install` from the repo root when adding dependencies (Bun workspaces).
2. Build and smoke-test modified packages:
   ```bash
   bun --cwd mcp/<server> run build
   bun --cwd mcp/<server> run smoke
   ```
3. When adding or updating a server:
   - Update `$ServerCatalog` in `install.ps1` and `ALL_SERVERS` / `server_desc()` / `resolve_servers()` in `install.sh`.
   - Update `README.md`, `PROMPTS.md`, `AGENTS.md`, `rules/AGENTS.md`, `plugin.json`, and `CHANGELOG.md`.
4. See [`rules/AGENTS.md`](./rules/AGENTS.md) for full runtime rules and [`PROMPTS.md`](./PROMPTS.md) for usage examples.
