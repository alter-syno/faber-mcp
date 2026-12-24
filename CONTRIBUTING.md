# Contributing to Faber MCP

Thank you for helping improve **Faber MCP**!

## How to Contribute

1. Fork the repository and create a branch from `main`.
2. Navigate to the package you want to work on under `mcp/` (e.g., `mcp/faber-sql`).
3. Install dependencies (`bun install` or `npm install`) and make your changes.
4. Keep TypeScript code clean, strict, and self-documenting.
5. Build and verify your changes:
   ```bash
   npm run build
   npm run smoke   # when available
   ```
6. Open a Pull Request describing which package changed and why.

## Ideas Welcome

- **faber-sql**: PostgreSQL and SQLite drivers alongside MySQL/MariaDB, plus Herd/Docker presets
- **faber-nosql**: MongoDB, Redis/Valkey, and local JSON/KV adapters
- **faber-api**: OpenAPI/route discovery and GraphQL helpers
- **faber-env**: Schema validation and monorepo `.env` sync tools
- **faber-seed**: Snapshot/restore and deterministic fake data generators
- New MCP agent config templates, installer targets, and documentation improvements
