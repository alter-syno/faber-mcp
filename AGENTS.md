# AGENTS.md

Instructions for AI coding agents working inside the **Faber SQL** repository:

- Source code lives in `src/` (TypeScript, ESM, strict mode). Compiled output goes to `dist/`.
- Keep code clean and concise with no unnecessary comments.
- Prefer pure JavaScript implementations over shelling out to external binaries (e.g., `mysqldump`) so the server remains cross-platform.
- Before finishing changes, run:
  ```bash
  npm run build
  npm run smoke
  ```
- When adding a new MCP agent config, update `configs/`, `install.ps1`, `install.sh`, and the table in `README.md`.
