# Faber MCP — Prompt Library

Copy and paste these prompts into any MCP-compatible AI agent (Antigravity, Cursor, Claude Code, Codex, Gemini CLI, Windsurf, Copilot, Devin, OpenCode, etc.) to use all **28 Faber MCP servers** safely.

---

## Databases & Seeding

### `faber-sql` — MySQL, MariaDB, PostgreSQL & SQLite (47 tools)
- *"Detect all local SQL engines running on my machine (including `.sqlite`/`.db` files)."*
- *"List databases in `shop_db`, show tables and foreign keys, and export a `.sql` backup before migrating."*
- *"Query my local PostgreSQL database and describe the `users` table."*
- *"Inspect the SQLite database `./dev.db` and show the first 10 rows."*

### `faber-nosql` — MongoDB Compass/`mongosh`, Redis/Valkey & Local KV/Doc (45 tools)
- *"Detect local MongoDB Compass, `mongosh`, `mongod`, and Redis/Valkey instances."*
- *"List MongoDB collections in `app_db` and infer the schema from 50 sample documents."*
- *"Run an aggregation pipeline on `orders` grouped by status."*
- *"Scan Redis keys matching `session:*` with their TTLs using `redis_scan`."*

### `faber-migrate` — SQL & NoSQL Migrations (5 tools)
- *"Scan this project's `.env*` files for local and hosted database connections (masked) and list existing migrations."*
- *"Add a new timestamped SQL migration called `add_user_roles`."*

### `faber-seed` — DB, Logs & Test-Fixture Seeder (10 tools)
- *"Generate 25 deterministic fake users for my local DB (ask me first before saving a seed file)."*
- *"Generate 30 realistic JSONL application logs for testing (ask me before saving)."*
- *"Generate TypeScript test fixtures for `orders` (ask me before saving)."*
- *"Anonymize this local JSON dump by scrubbing emails, phones, IPs, and tokens."*

---

## Quality Assurance & Code Health

### `faber-qa-design` (`/faber-qa-design`, 3 tools)
- *"Run `/faber-qa-design` on `src/` and check margins, spacing, mobile/desktop responsiveness, overlap, non-emoji icons, placeholders, tooltips, headings, dividers, loading states, and animations."*

### `faber-qa-server` (`/faber-qa-server`, 2 tools)
- *"Run `/faber-qa-server` on my backend for fast fetch, blocking I/O, N+1 loops, and CORS (ask me before checking OOP)."*

### `faber-qa-database` (`/faber-qa-database`, 2 tools)
- *"Run `/faber-qa-database` to check SQL/NoSQL relations, foreign keys, RLS, indexes, SQLi safety, and migrations (ask me before checking backups)."*

### `faber-anti-slop` (`/anti-slop`, 1 tool)
- *"Scan this project for AI-generated slop (`TODO`/`FIXME`, `console.log`, empty catches, placeholders, `: any`, `@ts-ignore`) and report before fixing."*

### `faber-clean-code` (`/faber-clean-code`, 3 tools)
- *"Scan `src/app.ts` with `clean_scan_file`, then format it cleanly only after I confirm."*

---

## Architecture, Web, Dev & Deploy

### `faber-mvc` (`/faber-mvc`, 3 tools)
- *"Audit my server folder for PascalCase MVC structure and show a refactor plan before creating folders."*

### `faber-web` (3 tools)
- *"Detect which web stack this repo uses, recommend the matching Faber builder skill, and audit production hygiene files."*

### `faber-wind` (`/faber-wind`, 3 tools)
- *"Check whether this project is a framework or plain HTML/PHP (ask me before adding `https://cdn.tailwindcss.com`), and analyze `style.css` for safe Tailwind conversion while keeping complex animations."*

### `faber-utility` (3 tools)
- *"Run `git_audit_repo`, `cicd_list_workflows`, and `seo_audit_project` on this repository."*

### `faber-documentation` (`/faber-documentation`, 4 tools)
- *"Scan this repo and create a structured `documentation_plan.md` for `README.md`. Wait for my approval before applying and auto-deleting the plan."*

### `faber-run-dev` (`/faber-run-dev`, 3 tools)
- *"Detect all runnable frontend and backend stacks here and preview `run-dev.ps1` / `run-dev.sh` scripts before saving."*

### `faber-deploy` (`/faber-deploy`, 3 tools)
- *"Detect my stack and check Vercel/Netlify/Render/Docker CLIs — ask me first before configuring Free Deployment."*

---

## Media, Email, Auth & API

### `faber-cloudinary` (`/faber-cloudinary`, 3 tools)
- *"Check my Cloudinary env keys (masked) and scan local images that must move to Cloudinary (ask me first for non-image assets)."*

### `faber-brevo` (`/faber-brevo`, 4 tools)
- *"Check my Brevo env config (masked) and generate a clean, non-generic verification email template with Email QA."*

### `faber-mail` (6 tools)
- *"Detect if Mailpit/MailHog is running locally and extract OTP codes and verification links from recent emails."*

### `faber-auth` (3 tools)
- *"Decode this JWT payload/expiry, audit this `Set-Cookie` header, and check CORS preflight on `http://127.0.0.1:3000/api`."*

### `faber-api` (5 tools)
- *"Discover API routes in this project, test `GET /api/health`, and measure latency across 5 requests."*

---

## Local Runtime, Env & Agent Workflow

### `faber-env` (9 tools)
- *"Compare `.env` against `.env.example` without printing raw secret values, scan code for missing env keys, and verify `.gitignore`."*

### `faber-ports` (4 tools)
- *"Show which common dev ports are currently busy and find what process owns port `3000`."*

### `faber-docker` (6 tools)
- *"Check Docker status, list running containers, and show the last 50 log lines for `api`."*

### `faber-logs` (5 tools)
- *"Discover `.log` files in this project and group repeated `ERROR` lines by frequency."*

### `faber-assets` (`/faber-assets`, 5 tools)
- *"Run `assets_audit_brands` to find any brand names (Google, GitHub, Stripe, etc.) using fake letter badges or generic icons instead of real official SVG logos."*
- *"Scan `public/` for oversized images, check favicon/OG files, and audit HTML/JSX for missing `alt` text."*

### `faber-motion` (`/faber-motion`, 3 tools)
- *"Run `/faber-motion` to scan my UI components for missing animations/interactivity and recommend Framer Motion, GSAP, Three.js, or generate an adaptive `faber-motion.js` for vanilla HTML/CSS/JS."*

### `faber-optimizer` (3 tools)
- *"Audit the context budget of `src/` and rank the largest files by estimated token count."*

### `faber-phase` (`/faber-phase`, 4 tools)
- *"Split this implementation into token-safe phases with `phase_plan`, execute only Phase 1, and stop to ask me before continuing."*
