# Faber MCP — Prompt Library

Copy and paste these prompts into any MCP-compatible AI agent (Antigravity, Cursor, Claude Code, Codex, Gemini CLI, Windsurf, Copilot, Devin, OpenCode, Claude Web, ChatGPT Web, Gemini Web, etc.) to use all **156 MCP & suite packages** and **1,196 skills** (`1,164` web-accessible, `32` local-only) safely.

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

## `faber-student` & Education Skills
- *"`/faber-student` Help me pick the right skill for my Grade 12 research paper."*
- *"`/faber-capstone` Scan my project folder line by line, build `faber-docs/scan/manifest.md`, and generate `faber-docs/Prompt.md`."*
- *"`/faber-thesis` Check alignment between my Title, Statement of the Problem, Methodology, and Conclusions."*
- *"`/faber-research` Help me structure my Practical Research 2 paper for SY 2026-2027 (verify DepEd guidelines first)."*
- *"`/faber-essay` Outline a 600-word Taglish position paper based on my own stand."*
- *"`/faber-activity` Explain this math problem step by step and give me 3 practice questions."*
- *"`/faber-summarizer` Summarize this story/PDF into TL;DR, key takeaways, definitions, and review questions."*
- *"`/faber-explain` Teach me recursion step by step using a real-life analogy and check if I understand after each step."*
- *"`/faber-learn` Teach me how HTTP caching works with a concrete example, a real-life analogy, verified sources, and ask if I understand before going deeper."*
- *"`/faber-literal` Review my plan/code with zero sugar-coating — give me only verified facts, what's wrong, and the exact fix."*

## Everyday & Specialist Suites (60 Skills)
- *"`/faber-finance` Build a realistic PHP monthly budget from my income and fixed bills."*
- *"`/faber-tax-ph` Compare 8% flat vs graduated income tax basics for a PH freelancer (verify current BIR rules first)."*
- *"`/faber-creator` Write a tight 45-second TikTok script with hook, beats, and visual cues."*
- *"`/faber-legal-plain` Explain this rental lease in plain English and flag unusual clauses (not legal advice)."*
- *"`/faber-health-info` Explain this lab term in plain language using WHO/DOH/NHS sources (not medical advice)."*
- *"`/faber-accessibility` Audit this JSX component for WCAG 2.2 AA contrast, keyboard nav, and ARIA issues."*
- *"`/faber-translate` Convert this English product copy into natural Taglish without awkward literal phrasing."*
- *"`/faber-studio` I need an editorial hero image prompt, matching CSS grain background, and WCAG-checked dark/light palette for my project."*

## `faber-teacher`
- *"`/faber-teacher` Help me choose the right tool for today's class."*
- *"`/faber-lesson-plan` Build a 60-minute lesson plan and 10-slide presentation outline (ask my style, rubric, and syllabus first)."*
- *"`/faber-grade` Compute weighted final grades from the CSV scores I paste (ask my grading weights first)."*
- *"`/faber-teacher-activity` Create a 20-item quiz from my lesson notes and split it into Set A and Set B with matching answer keys."*
- *"`/faber-attendance` Show a per-student attendance prompt list for this class roster, then generate a formal dated sheet."*
- *"`/faber-check` Check these student worksheets against my answer key and ask me about any ambiguous answers."*

## `faber-work` & Government Skills
- *"`/faber-work` Help me pick the right skill for this office document or task."*
- *"`/faber-gov` Draft a formal Memorandum (or Special Order / Endorsement / Travel Order / Accomplishment Report) with official routing placeholders."*
- *"`/faber-resume` Tailor my resume and cover letter to this job posting without inventing experience."*
- *"`/faber-email-work` Write a clear follow-up email with a direct subject line, ask, and deadline."*
- *"`/faber-meeting` Turn these raw notes into structured minutes with decisions, owners, and due dates."*
- *"`/faber-report` Summarize these updates into an executive report with status, risks, and next actions."*
- *"`/faber-sop` Document this repeatable process as a numbered SOP with roles and edge cases."*
- *"`/faber-interview` Run a mock interview for this role one question at a time with specific feedback."*
- *"`/faber-spreadsheet` Give me the exact Excel/Sheets formulas and layout for this tracker."*
- *"`/faber-present` Build a 10-slide presentation outline with speaker notes and layout suggestions."*
- *"`/faber-contract` Review this agreement in plain English and flag risky clauses (not legal advice)."*
- *"`/faber-invoice` Generate an itemized invoice or quotation in Markdown/PDF from my line items."*
- *"`/faber-schedule` Build a realistic task timeline with milestones, dependencies, and buffers."*
