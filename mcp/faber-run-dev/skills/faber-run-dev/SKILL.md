---
name: faber-run-dev
description: Detect every runnable frontend and backend stack in a project and generate clean cross-platform run-dev.ps1 / run-dev.sh scripts using the faber-run-dev MCP server. Use when the user types /faber-run-dev.
---

# Faber Run Dev — Local Runner Script Generator

Use `/faber-run-dev` to create one-command dev runner scripts tailored to the user's exact stack (Node/Bun, Next.js, Vite, Django, Laravel, Vanilla PHP, Spring Boot, ASP.NET Core, Rust, static HTML/JS).

## Companion MCP Tools (`faber-run-dev`)
- `run_dev_detect` — scans root & common subfolders (`frontend/`, `client/`, `web/`, `app/`, `backend/`, `server/`, `api/`) and detects every runnable service.
- `run_dev_generate_script` (**requires `confirm: true`**) — previews and writes `run-dev.ps1` (Windows) and/or `run-dev.sh` (macOS/Linux).
- `run_dev_list_scripts` — lists existing `run-*.ps1` / `run-*.sh` / `start*.bat` scripts.

## Workflow
1. Run `run_dev_detect` and show the detected services & dev commands.
2. Call `run_dev_generate_script` with `confirm: false` first to preview the exact script(s).
3. Ask the user to confirm, then retry with `confirm: true` to write the files.
4. Remind the user of any prerequisite services (e.g., MySQL/MongoDB/Redis — pair with `faber-ports`).
