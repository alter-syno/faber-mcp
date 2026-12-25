---
name: faber-run-dev
description: Detect every runnable frontend and backend stack in a project and generate clean cross-platform run-dev.ps1 / run-dev.sh scripts using the faber-run-dev MCP server. Use when the user types /faber-run-dev.
---

# Faber Run Dev

## What this does
Makes one script that starts your whole app (frontend and backend) on your computer.

## How to ask
```
/faber-run-dev create a script to run my project
/faber-run-dev list my run scripts
/faber-run-dev update the script, I added a server
```

## Words used here
| Word | Meaning |
|---|---|
| Stack | The languages and frameworks used |
| Service | One thing that runs, such as the frontend or API |
| Port | The number a local service listens on |
| `.ps1` / `.sh` | Script for Windows / for macOS and Linux |

## Hard rules
1. Preview first. Write only after the user confirms.
2. Use the commands the project really has (`package.json` scripts, manifests). Never invent one.
3. Never put secrets in a script.
4. Do not overwrite an existing script without approval.
5. Do not install packages, start databases or kill processes without asking.

## Tools
Use these when available. If not, inspect the files yourself and say so.

| Tool | Does |
|---|---|
| `run_dev_detect` | Scans the root, `frontend/`, `client/`, `web/`, `app/`, `backend/`, `server/`, `api/` |
| `run_dev_generate_script` | `confirm: false` previews; `confirm: true` writes |
| `run_dev_list_scripts` | Lists `run-*.ps1`, `run-*.sh`, `start*.bat` |

## Usual commands (confirm against the project)
| Stack | Command |
|---|---|
| Bun / Node | `bun run dev`, `npm run dev` |
| Django | `python manage.py runserver` |
| Laravel | `php artisan serve` |
| Plain PHP | `php -S localhost:8000 -t <public folder>` |
| Spring Boot | `./mvnw spring-boot:run`, `./gradlew bootRun` |
| ASP.NET Core | `dotnet run` |
| Rust | `cargo run` |
| Static HTML | a local static server |

## Steps
1. List existing run scripts.
2. Detect services and show each with its folder, command and port.
3. Check needs: runtimes, installed packages, `.env` files, database (`faber-ports` can check ports).
4. Preview with `confirm: false`. Wait.
5. Write with `confirm: true`: `run-dev.ps1` and/or `run-dev.sh`.
6. Test it, then tell the user how to start and stop.

## A good script
- Works from any folder (uses its own location)
- Checks that each runtime exists and gives a clear message if not
- Labels each service's output
- Stops all services it started on Ctrl+C
- Stops with an error if a service fails

Run it: `powershell -File run-dev.ps1` or `bash run-dev.sh`

## Done when
- [ ] Every service detected or explained
- [ ] User approved the preview
- [ ] Script tested, or clearly marked untested
- [ ] Prerequisites listed

## Report format
```
Services: <name, command, port>
Files: <scripts>
Needed first: <database, env, installs>
Tested: <yes / no and why>
Start with: <command>
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Port already in use | Show which program uses it; ask before stopping it |
| Command not found | Install the runtime or reopen the terminal |
| PowerShell blocks the script | Explain the policy; ask before changing it |
| One service exits | Run it alone and read its error |
