# Contributing to Faber SQL

Thank you for helping improve **Faber SQL**!

## How to Contribute

1. Fork the repository and create a branch from `main`.
2. Install dependencies (`bun install` or `npm install`) and make your changes.
3. Keep TypeScript code clean, strict, and self-documenting.
4. Build and verify against a local MySQL/MariaDB server (XAMPP, Laragon, WAMP, MAMP, or Docker):
   ```bash
   npm run build
   npm run smoke
   ```
5. Open a Pull Request describing what changed and why.

## Ideas Welcome

- Additional local stack auto-detection rules (e.g., Herd, Docker Compose presets)
- New MCP agent config templates and installer targets
- Additional schema/query helpers and tests
- Documentation improvements
