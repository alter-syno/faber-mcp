# Contributing to Faber MCP

Thank you for helping improve **Faber MCP** (**31 MCP servers**, **58 skills**, remote HTTP gateway `server/`, and web library `client/` at [fabermcp.vercel.app](https://fabermcp.vercel.app))!

## How to Contribute

1. Fork the repository and create a branch from `main` (or `develop`).
2. Navigate to the package you want to work on:
   - `mcp/<server>/` — local/dual-mode MCP servers and bundled skills
   - `server/` — remote Streamable HTTP MCP gateway (Render)
   - `client/` — Next.js + Bun + TypeScript web library (Vercel)
   - `skills/` — root skill mirrors synced to local agents and web bundles
3. Install dependencies (`bun install` from repo root or inside the target package).
4. Keep TypeScript strict, clean, and formatted (use Prettier in `client/`).
5. Build and verify before opening a PR:
   ```bash
   bun --cwd mcp/<server> run build
   bun --cwd mcp/<server> run smoke
   # For client/
   cd client && bun run test && bun run build
   # For server/
   cd server && bun run build && bun run smoke
   ```
6. When adding a new MCP server or skill, also update:
   - `install.ps1` and `install.sh`
   - `README.md`, `AGENTS.md`, `PROMPTS.md`, and `CHANGELOG.md`
   - `server/src/test/smoke.ts` (if web-accessible) and `client/src/data/catalog.json` + `client/src/Tests/Catalog.test.ts`
7. Open a Pull Request describing which package changed, why, and what tests you ran.
