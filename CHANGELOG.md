# Changelog

## 1.0.1 — 2026-12-24

- Fixed TypeScript build failure (`TS2345`) with `mysql2@3.27.0` by narrowing `escapeValue()` inputs in `src/sql-utils.ts` before calling `mysql.escape()` (handling `bigint` via `.toString()`, `number`/`string` directly, and falling back to `String(value)`).
- Updated `install.ps1` to check `$LASTEXITCODE` after dependency installation and `tsc` so build failures stop the installer instead of reporting success.

## 1.0.0 — 2026-12-24

- Initial public open-source release of **Faber SQL**.
- 39 MCP tools covering connection auto-detection, database management, schema/DDL, raw SQL & CRUD, SQL file management, and pure-JS import/export (`.sql`, `.csv`, `.json`).
- Auto-detection for XAMPP, Laragon (multi-version), WAMP, MAMP, Homebrew, and standalone MySQL/MariaDB.
- Universal installers (`install.ps1` and `install.sh`) supporting 14+ AI agents: Antigravity, Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI, Codex CLI, GitHub Copilot (VS Code), Cline, Roo Code, Devin, OpenCode, Continue, Zed, and custom configs.
