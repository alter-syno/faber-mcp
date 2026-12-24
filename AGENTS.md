# AGENTS.md — Faber MCP Guide for AI Coding Agents

This file tells AI coding agents how the **Faber MCP** monorepo is organized, how to make changes safely, and how to use the Faber MCP servers correctly.

---

## 1. Repository Layout

```text
faber-mcp/
├── install.ps1             # Centralized, selectable installer (Windows)
├── install.sh              # Centralized, selectable installer (macOS / Linux)
├── configs/                # MCP JSON/TOML templates for all 14 supported agents
├── plugin.json             # Antigravity plugin manifest
├── .claude-plugin/         # Claude Code plugin manifest
├── .cursor-plugin/         # Cursor plugin manifest
├── gemini-extension.json   # Gemini CLI extension manifest
├── rules/
│   └── AGENTS.md           # Runtime safety & usage rules loaded by plugins
├── skills/                 # Step-by-step skill guides for each MCP server
│   ├── faber-sql/SKILL.md
│   ├── faber-nosql/SKILL.md
│   ├── faber-api/SKILL.md
│   ├── faber-env/SKILL.md
│   └── faber-seed/SKILL.md
├── PROMPTS.md              # Ready-to-use prompt library for developers
├── icons/
│   ├── logo.svg            # Faber MCP master logo
│   └── agents/             # Supported AI agent badges
└── mcp/                    # Self-contained MCP server packages
    ├── faber-sql/          # Local SQL (MySQL, MariaDB; Postgres & SQLite planned)
    ├── faber-nosql/        # Local NoSQL (MongoDB, Redis/Valkey, KV)
    ├── faber-api/          # Local HTTP / REST / GraphQL tester
    ├── faber-env/          # Safe local .env & secrets manager
    └── faber-seed/         # Local DB backup, snapshot, diff & fake data seeder
```

---

## 2. Core Principles for Every Package

- **Zero-config local discovery**: Auto-detect common local stacks (XAMPP, Laragon, WAMP, MAMP, Homebrew, Docker, standalone) before asking the user for paths or ports.
- **Pure JavaScript first**: Avoid shelling out to external CLI binaries (`mysqldump`, `mongodump`, `curl`, etc.) so every server works reliably across Windows, macOS, and Linux.
- **Strict TypeScript ESM**: Source lives in `mcp/<server>/src/`, compiled output in `mcp/<server>/dist/`. No unnecessary comments or dead code.
- **Safe by default**:
  - Support optional read-only guards (e.g., `FABER_SQL_READ_ONLY=true`) and path restrictions.
  - Never print raw secret values into LLM context (`faber-env` masks by default).
  - Never run destructive actions without clearly verifying the target first.
- **Consistent branding**: Every server keeps `mcp/<server>/icons/logo.svg` using the Faber dark rounded square (`#111113`), border (`#27272A`), white strokes (`#F4F4F5`), and top-right diamond spark.

---

## 3. Workflow When Editing Code in This Repo

1. Check which package is affected under `mcp/<server>/`.
2. Keep changes scoped to that package unless updating the centralized installer, docs, or skills.
3. Verify the build (and smoke test when available):
   ```bash
   npm --prefix mcp/faber-sql run build
   npm --prefix mcp/faber-sql run smoke
   ```
4. When adding or renaming a server:
   - Update `$ServerCatalog` in `install.ps1` and `ALL_SERVERS` / `server_desc()` in `install.sh`.
   - Add `skills/<server>/SKILL.md`, `mcp/<server>/icons/logo.svg`, and `mcp/<server>/README.md`.
   - Update `README.md`, `PROMPTS.md`, and `rules/AGENTS.md`.
5. When adding a new AI agent target:
   - Add its template in `configs/`.
   - Update `install.ps1`, `install.sh`, and the Supported Agents table in `README.md`.

---

## 4. Using Faber MCP Tools (Summary)

See [`rules/AGENTS.md`](./rules/AGENTS.md) for the full runtime rules and [`skills/`](./skills/) for each server's detailed workflow.
