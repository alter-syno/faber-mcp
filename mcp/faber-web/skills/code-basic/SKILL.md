---
name: code-basic
description: Builds a clean lightweight web app with HTML, vanilla JavaScript, plain CSS, Tailwind CDN or Bootstrap, optional vanilla PHP API, and SQLite, MySQL, PostgreSQL or MongoDB. Use when the user types /code-basic or wants a web app without a heavy framework.
---

<img src="./logo.svg" alt="code-basic logo" width="36" height="36" />

# Code Basic

## Hard rules
1. No heavy framework unless the user asks.
2. Small files, one job each. Never one giant `index.html` or `app.js`.
3. Only `public/` is web-accessible. `.env`, database files and source stay outside it.
4. No placeholder logic or fake data presented as real.

## Step 1: Ask (only what is missing), then wait
1. Static (HTML + JS) or PHP (pages + API)?
2. Styling: plain CSS, Tailwind CDN, Bootstrap CDN, or Bootstrap offline?
3. Database: SQLite, MySQL, PostgreSQL, MongoDB or none? (Static sites cannot hold database credentials.)
4. Scope: landing page, CRUD app, dashboard, or API plus frontend?
5. Learning/demo only, or real users?

## Step 2: Read
| File | When |
|---|---|
| `references/Structure.md` | Folders, components, styling |
| `references/DatabaseAndApi.md` | Any PHP, API or database work |

## Step 3: Build
Show the file list, then build one working feature at a time.

## Tailwind CDN
The user's preference is `https://cdn.tailwindcss.com` (not jsDelivr). This is the older v3 Play CDN and is for development only. If the app is for real users, say so and offer a built CSS file made with the Tailwind CLI. Tailwind v4's browser build is served from a package CDN, so ask before switching.

## Step 4: Verify
- `php -l` on every PHP file
- Run it: `php -S localhost:8000 -t public`
- `.env` and the database file must NOT open in the browser
- Test invalid input, empty state, errors, and 360 / 768 / 1440px
- Report what was built, how to run it, and what was not tested
## Companion MCP Tools (`faber-web`)
When the `faber-web` MCP server is available, use it to confirm stack & project readiness first:
- `web_detect_stack` — detect the repository's frontend/backend stack and matching Faber skill
- `web_list_stacks` — list all supported Faber web stacks
- `web_audit_hygiene` — check `.env.example`, `.gitignore`, `README.md`, `Dockerfile`/`compose`, `.github/workflows`, and `AGENTS.md`
