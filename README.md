<p align="center">
  <img src="./icons/logo.svg" alt="Faber MCP logo" width="68" height="68" />
</p>

<h1 align="center">Faber MCP</h1>

<p align="center">
  <strong>Open-Source Suite of 158 MCP &amp; Suite Packages · 1,218 AI Agent Skills</strong><br />
  One centralized, selectable installer &amp; remote Streamable HTTP gateway uniting Physical Document &amp; Signature Digitization, Document Tools, 2×2/Passport ID Photos &amp; Formal Attire, Corporate Headshots, local SQL/NoSQL/DevOps/Git/AST MCPs, Printing/Apparel/Official Seals/Logos/Calendars (high-res non-pixelated flat templates), Cloud, Data-Eng, Non-Tech Guides, and Everyday Life across every MCP-compatible AI agent.
</p>

<p align="center">
  <img src="./icons/agents/antigravity.svg" alt="Antigravity" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/cursor-badge.svg" alt="Cursor" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/claude-code.svg" alt="Claude Code" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/codex.svg" alt="Codex CLI" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/gemini.svg" alt="Gemini CLI" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/windsurf-badge.svg" alt="Windsurf" width="30" height="30" />&nbsp;&nbsp;&nbsp;
  <img src="./icons/agents/copilot.svg" alt="GitHub Copilot" width="30" height="30" />
</p>

<p align="center">
  <a href="https://fabermcp.vercel.app"><strong>Web Library (fabermcp.vercel.app)</strong></a> •
  <a href="#remote-web-gateway-claude--chatgpt--gemini">Remote MCP</a> •
  <a href="#centralized-installer">Install</a> •
  <a href="#packages">Packages</a> •
  <a href="#skills-rules--prompts">Skills &amp; Prompts</a> •
  <a href="#supported-agents">Supported Agents</a> •
  <a href="./CONTRIBUTING.md">Contributing</a> •
  <a href="./LICENSE">MIT License</a>
</p>

---

## Remote Web Gateway (Claude / ChatGPT / Gemini)

Browse all **1,218 skills** and **158 MCP & suite packages** on **[fabermcp.vercel.app](https://fabermcp.vercel.app)** — download any of the **1,186 web-accessible skills** zipped live from GitHub (for literal `/` skills in Claude Web & Gemini Web), or connect an isolated remote MCP endpoint:

- **All-in-One Hub (31 live tools: 3 skill routers + 28 `browser_*` tools + 1,186 MCP prompts):** `https://fabermcp.vercel.app/mcp`
- **Isolated Per-Skill URLs:** `https://fabermcp.vercel.app/mcp/<skill-name>` (e.g. `/mcp/faber-student`, `/mcp/faber-teacher`, `/mcp/faber-work`, `/mcp/faber-learn`, `/mcp/faber-literal`)
- **Connect Guide (browser page):** `https://fabermcp.vercel.app/connect`
- **Live Server Health & Usage:** `https://fabermcp.vercel.app/health` *(anonymous aggregate skill/tool counts only — never prompts, outputs, usernames, or IPs)*
- **Faber Brain (Interactive Knowledge Graph):** [`https://faber-brain.vercel.app`](https://faber-brain.vercel.app) *(source in [`graph/`](./graph/README.md) — maps all `mcp/` and `skills/` markdown files with structure & color presets, zero server needed locally)*
- **Skills Directory (JSON):** `https://fabermcp.vercel.app/skills`
- **Local-only skills (32):** `faber-api`, `faber-ast`, `faber-backup`, `faber-bench-db`, `faber-cert`, `faber-cron`, `faber-deps`, `faber-diff`, `faber-docker`, `faber-env`, `faber-fonts`, `faber-git`, `faber-i18n`, `faber-logs`, `faber-mail`, `faber-media`, `faber-migrate`, `faber-mock`, `faber-nosql`, `faber-openapi`, `faber-perf`, `faber-ports`, `faber-regex`, `faber-run-dev`, `faber-scaffold`, `faber-schema`, `faber-seed`, `faber-sql`, `faber-ssh`, `faber-sysinfo`, `faber-test`, `secret-injector` (require local PC installer below).

---

## Centralized Installer

Run one command to interactively pick **which Faber MCP server(s)** and **which AI agent(s)** to install, update, or uninstall.

### Windows (PowerShell)

```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```

### macOS & Linux

```bash
curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash
```

### Non-Interactive Flags

**Windows (PowerShell):**

```powershell
.\install.ps1 -Action install -Servers faber-sql -Agent antigravity -Yes
.\install.ps1 -Action install -Servers sql,env -Agent cursor,claude-code -DryRun
.\install.ps1 -Action install -Servers faber-sql -Agent all -DbPort 3306 -DbUser root -Yes
.\install.ps1 -Action update -Servers all -Agent cursor -Yes
.\install.ps1 -Action uninstall -Servers faber-sql -Agent cursor -Yes
```

**macOS & Linux:**

```bash
./install.sh --install --servers faber-sql --agent antigravity --yes
./install.sh --install --servers sql,env --agent cursor,claude-code --dry-run
./install.sh --install --servers faber-sql --agent all --port 3306 --user root --yes
./install.sh --update --servers all --agent cursor --yes
./install.sh --uninstall --servers faber-sql --agent cursor --yes
```

> Both installers safely merge or remove **only** the selected `faber-*` entries and preserve all of your other MCP servers.

---

## Packages

| Logo | Server | Status | Description |
| :---: | :--- | :---: | :--- |
| <img src="./mcp/faber-sql/icons/logo.svg" alt="Faber SQL" width="36" height="36" /> | **[`faber-sql`](./mcp/faber-sql/README.md)** | Ready (v2, 47 tools) | Universal local SQL MCP server — MySQL, MariaDB, **PostgreSQL** (`pg`), and **SQLite** (`node:sqlite`). |
| <img src="./mcp/faber-nosql/icons/logo.svg" alt="Faber NoSQL" width="36" height="36" /> | **[`faber-nosql`](./mcp/faber-nosql/README.md)** | Ready (v2, 45 tools) | Local NoSQL MCP server — **MongoDB Compass & `mongosh`** (29 tools), Redis/Valkey RESP client, and local JSON KV/doc store. |
| <img src="./mcp/faber-api/icons/logo.svg" alt="Faber API" width="36" height="36" /> | **[`faber-api`](./mcp/faber-api/README.md)** | Ready (v1, 5 tools) | Local HTTP / REST / GraphQL endpoint tester, route discovery, latency checks, and JSON schema diff. |
| <img src="./mcp/faber-env/icons/logo.svg" alt="Faber Env" width="36" height="36" /> | **[`faber-env`](./mcp/faber-env/README.md)** | Ready (v1, 9 tools) | Safe local `.env` & secrets manager — masked reads, diff, sync, code audit, and `.gitignore` checks. |
| <img src="./mcp/faber-seed/icons/logo.svg" alt="Faber Seed" width="36" height="36" /> | **[`faber-seed`](./mcp/faber-seed/README.md)** | Ready (v1, 8 tools) | Local DB backup, snapshot/restore, schema diff, PII anonymization, and deterministic fake data generator. |
| <img src="./mcp/faber-optimizer/icons/logo.svg" alt="Faber Optimizer" width="36" height="36" /> | **[`faber-optimizer`](./mcp/faber-optimizer)** | Ready (v1, 3 tools) | Agent token estimator, context-budget file audit, and sequential task phase planner. |
| <img src="./mcp/faber-anti-slop/icons/logo.svg" alt="Faber Anti-Slop" width="36" height="36" /> | **[`faber-anti-slop`](./mcp/faber-anti-slop)** | Ready (v1, 1 tool) | Codebase scanner for AI slop (`TODO`/`FIXME`, `console.log`, empty catches, placeholders, `: any`, `@ts-ignore`). |
| <img src="./mcp/faber-web/icons/logo.svg" alt="Faber Web" width="36" height="36" /> | **[`faber-web`](./mcp/faber-web)** | Ready (v1, 3 tools) | Unified web stack detector, skill router, and project hygiene auditor across all 8 Faber web stacks. |
| <img src="./mcp/faber-utility/icons/logo.svg" alt="Faber Utility" width="36" height="36" /> | **[`faber-utility`](./mcp/faber-utility)** | Ready (v1, 3 tools) | Unified Git/GitHub readiness (`git-astra`), CI/CD workflow (`cicd-master`), and SEO auditor (`seo-master`). |
| <img src="./mcp/faber-ports/icons/logo.svg" alt="Faber Ports" width="36" height="36" /> | **[`faber-ports`](./mcp/faber-ports)** | Ready (v1, 4 tools) | Local ports, PIDs & dev-service inspector with confirm-first process kill. |
| <img src="./mcp/faber-docker/icons/logo.svg" alt="Faber Docker" width="36" height="36" /> | **[`faber-docker`](./mcp/faber-docker)** | Ready (v1, 6 tools) | Docker & Compose companion with capped logs and confirm-first restart/prune. |
| <img src="./mcp/faber-mail/icons/logo.svg" alt="Faber Mail" width="36" height="36" /> | **[`faber-mail`](./mcp/faber-mail)** | Ready (v1, 6 tools) | Local Mailpit/MailHog email & webhook catcher with OTP/link extraction. |
| <img src="./mcp/faber-logs/icons/logo.svg" alt="Faber Logs" width="36" height="36" /> | **[`faber-logs`](./mcp/faber-logs)** | Ready (v1, 5 tools) | Local log viewer, severity filter, error grouper & confirm-first truncate. |
| <img src="./mcp/faber-auth/icons/logo.svg" alt="Faber Auth" width="36" height="36" /> | **[`faber-auth`](./mcp/faber-auth)** | Ready (v1, 3 tools) | JWT decoder, expiry checker, `Set-Cookie` security audit & CORS checker. |
| <img src="./mcp/faber-assets/icons/logo.svg" alt="Faber Assets" width="36" height="36" /> | **[`faber-assets`](./mcp/faber-assets)** | Ready (v2, 5 tools) | **Real brand logos/icons auditor** (`assets_audit_brands`), SVG minifier, `alt`-text audit & favicon checklist. |
| <img src="./mcp/faber-documentation/icons/logo.svg" alt="Faber Documentation" width="36" height="36" /> | **[`faber-documentation`](./mcp/faber-documentation)** | Ready (v1, 4 tools) | Plan-first, anti-slop README/docs generator (`documentation_plan.md` → approve → write → auto-delete plan). |
| <img src="./mcp/faber-qa-design/icons/logo.svg" alt="Faber QA Design" width="36" height="36" /> | **[`faber-qa-design`](./mcp/faber-qa-design)** | Ready (v1, 3 tools) | Strict UI/UX QA auditor (layout, margins, responsiveness, overlap, no-emoji icons, tooltips, headings, dividers, loading & animations). |
| <img src="./mcp/faber-phase/icons/logo.svg" alt="Faber Phase" width="36" height="36" /> | **[`faber-phase`](./mcp/faber-phase)** | Ready (v1, 4 tools) | Token-aware phased planner with budget checks, auto-splitting, state persistence & stop-and-ask gates. |
| <img src="./mcp/faber-qa-server/icons/logo.svg" alt="Faber QA Server" width="36" height="36" /> | **[`faber-qa-server`](./mcp/faber-qa-server)** | Ready (v1, 2 tools) | Strict backend QA (fast fetch, blocking I/O, N+1 loops, CORS, optional OOP check). |
| <img src="./mcp/faber-qa-database/icons/logo.svg" alt="Faber QA Database" width="36" height="36" /> | **[`faber-qa-database`](./mcp/faber-qa-database)** | Ready (v1, 2 tools) | Strict SQL/NoSQL QA (relations, FKs, RLS, SQLi, indexes, migrations, optional backup check). |
| <img src="./mcp/faber-migrate/icons/logo.svg" alt="Faber Migrate" width="36" height="36" /> | **[`faber-migrate`](./mcp/faber-migrate)** | Ready (v1, 5 tools) | Unified SQL & NoSQL migration manager (local/hosted connection detect, list/add/update/delete). |
| <img src="./mcp/faber-mvc/icons/logo.svg" alt="Faber MVC" width="36" height="36" /> | **[`faber-mvc`](./mcp/faber-mvc)** | Ready (v1, 3 tools) | PascalCase MVC auditor, refactor planner & confirm-first folder scaffolder. |
| <img src="./mcp/faber-cloudinary/icons/logo.svg" alt="Faber Cloudinary" width="36" height="36" /> | **[`faber-cloudinary`](./mcp/faber-cloudinary)** | Ready (v1, 3 tools) | Cloudinary storage policy enforcer (all images → Cloudinary, non-image assets → ask user first). |
| <img src="./mcp/faber-clean-code/icons/logo.svg" alt="Faber Clean Code" width="36" height="36" /> | **[`faber-clean-code`](./mcp/faber-clean-code)** | Ready (v1, 3 tools) | Low-token clean-code scanner & Prettier-style formatter (indent, blanks, dedupe imports, comments). |
| <img src="./mcp/faber-brevo/icons/logo.svg" alt="Faber Brevo" width="36" height="36" /> | **[`faber-brevo`](./mcp/faber-brevo)** | Ready (v1, 4 tools) | Enforces Brevo for all emails, masked config check, non-generic HTML templates & Email QA. |
| <img src="./mcp/faber-wind/icons/logo.svg" alt="Faber Wind" width="36" height="36" /> | **[`faber-wind`](./mcp/faber-wind)** | Ready (v1, 3 tools) | Tailwind CDN (`cdn.tailwindcss.com`, never jsdelivr) helper & CSS-to-Tailwind analyzer. |
| <img src="./mcp/faber-run-dev/icons/logo.svg" alt="Faber Run Dev" width="36" height="36" /> | **[`faber-run-dev`](./mcp/faber-run-dev)** | Ready (v1, 3 tools) | Detects frontend/backend stacks & generates cross-platform `run-dev.ps1` / `run-dev.sh` scripts. |
| <img src="./mcp/faber-deploy/icons/logo.svg" alt="Faber Deploy" width="36" height="36" /> | **[`faber-deploy`](./mcp/faber-deploy)** | Ready (v1, 3 tools) | Ask-first Free Deployment (Vercel / Netlify / Render CLI; Docker only for non-JS servers). |
| <img src="./mcp/faber-motion/icons/logo.svg" alt="Faber Motion" width="36" height="36" /> | **[`faber-motion`](./mcp/faber-motion)** | Ready (v1, 3 tools) | Animation/interactivity scanner (Framer Motion, GSAP, Three.js or adaptive vanilla `faber-motion.js`). |
| <img src="./mcp/faber-student/icons/logo.svg" alt="Faber Student" width="36" height="36" /> | **[`faber-student`](./mcp/faber-student/README.md)** | Ready (v1, 11 tools) | Student toolkit (capstone, thesis, SHS research, essay, activity, summarizer) with local stdio + remote HTTP modes, full code scan, Crossref citation check & `.docx`/`.pdf` export. |
| <img src="./mcp/faber-teacher/icons/logo.svg" alt="Faber Teacher" width="36" height="36" /> | **[`faber-teacher`](./mcp/faber-teacher/README.md)** | Ready (v1, 11 tools) | Teacher toolkit (lesson plans, code examples, slides, weighted grading, Set A/B anti-cheat activities, formal attendance, worksheet checking). |
| <img src="./mcp/faber-work/icons/logo.svg" alt="Faber Work" width="36" height="36" /> | **[`faber-work`](./mcp/faber-work/README.md)** | Ready (v1, 8 tools) | Work & government toolkit (13 standalone skills incl. `faber-gov` memos/orders/endorsements, resumes, emails, meetings, reports, SOPs, interviews, spreadsheets, decks, contracts, invoices & schedules) with `.docx`/`.pdf` export. |
| <img src="./mcp/faber-finance/icons/logo.svg" alt="Faber Finance" width="36" height="36" /> | **[`faber-finance`](./mcp/faber-finance/README.md)** | Ready (10 skills) | Everyday budgeting, freelance pricing, receipt cleanup, cashflow, savings, debt payoff & PH tax basics *(not tax/financial advice)*. |
| <img src="./mcp/faber-creator/icons/logo.svg" alt="Faber Creator" width="36" height="36" /> | **[`faber-creator`](./mcp/faber-creator/README.md)** | Ready (10 skills) | Video scripts, captions, human-voice editing, hooks, thumbnail briefs, newsletters, blogs, repurposing & content calendars. |
| <img src="./mcp/faber-legal-plain/icons/logo.svg" alt="Faber Legal Plain" width="36" height="36" /> | **[`faber-legal-plain`](./mcp/faber-legal-plain/README.md)** | Ready (10 skills) | Plain-English breakdowns for leases, privacy notices, NDAs, refunds, complaints, ToS, employment rights, demands & incidents *(not legal advice)*. |
| <img src="./mcp/faber-health-info/icons/logo.svg" alt="Faber Health Info" width="36" height="36" /> | **[`faber-health-info`](./mcp/faber-health-info/README.md)** | Ready (10 skills) | Fact-checked plain-language health literacy: lab terms, meal plans, workouts, sleep, symptom prep, labels, hydration, habits & first-aid info *(not medical advice)*. |
| <img src="./mcp/faber-accessibility/icons/logo.svg" alt="Faber Accessibility" width="36" height="36" /> | **[`faber-accessibility`](./mcp/faber-accessibility/README.md)** | Ready (10 skills) | WCAG audits for contrast, keyboard nav, ARIA, screen readers, alt text, captions, forms & readable UI. |
| <img src="./mcp/faber-translate/icons/logo.svg" alt="Faber Translate" width="36" height="36" /> | **[`faber-translate`](./mcp/faber-translate/README.md)** | Ready (10 skills) | Natural English, Filipino, Taglish, Bisaya & Ilocano translation, localization, proofreading, tone shifting, simplification & glossaries. |
| <img src="./mcp/faber-studio/icons/logo.svg" alt="Faber Studio" width="36" height="36" /> | **[`faber-studio`](./mcp/faber-studio/README.md)** | Ready (11 skills) | Anti-slop image prompts, CSS/SVG backgrounds, wallpapers, music/SFX, Web Audio synth, voice scripts, video shots, Three.js 3D scenes, WCAG palettes & brand kits. |
| <img src="./mcp/faber-hardware/icons/logo.svg" alt="Faber Hardware" width="36" height="36" /> | **[`faber-hardware`](./mcp/faber-hardware/README.md)** | Ready (11 skills) | PC builds/diagnostics, Arduino/ESP32 wiring, solar/UPS sizing, home Wi-Fi/VLANs, 3D printing, soldering & device buying. |
| <img src="./mcp/faber-agri/icons/logo.svg" alt="Faber Agri" width="36" height="36" /> | **[`faber-agri`](./mcp/faber-agri/README.md)** | Ready (11 skills) | Soil pH, planting calendars, hydroponics, organic IPM pest care, drip irrigation, seeds, compost, containers, livestock logs & yields. |
| <img src="./mcp/faber-pets/icons/logo.svg" alt="Faber Pets" width="36" height="36" /> | **[`faber-pets`](./mcp/faber-pets/README.md)** | Ready (11 skills) | Vet-prep logs, safe feeding & toxins, dog training, cat enrichment, puppies, grooming, travel, aquariums, budgets & sitter sheets. |
| <img src="./mcp/faber-auto/icons/logo.svg" alt="Faber Auto" width="36" height="36" /> | **[`faber-auto`](./mcp/faber-auto/README.md)** | Ready (11 skills) | Used-car checks, maintenance intervals, OBD-II codes, tires, noises, fuel logs, quote checks, EVs, moto gear & accident prep. |
| <img src="./mcp/faber-food/icons/logo.svg" alt="Faber Food" width="36" height="36" /> | **[`faber-food`](./mcp/faber-food/README.md)** | Ready (11 skills) | Recipe scaling, swaps, USDA food-safety temps, baking fixes, costing, menu engineering, prep timelines, fermentation & catering. |
| <img src="./mcp/faber-realty/icons/logo.svg" alt="Faber Realty" width="36" height="36" /> | **[`faber-realty`](./mcp/faber-realty/README.md)** | Ready (11 skills) | Property walks, renovation BOQs, contractor vetting, paint/tile calcs, rental yield, mortgages, layouts, tenant checks & HOA permits. |
| <img src="./mcp/faber-games/icons/logo.svg" alt="Faber Games" width="36" height="36" /> | **[`faber-games`](./mcp/faber-games/README.md)** | Ready (11 skills) | GDD-lite, DPS/TTK & economy math, level flow, playtesting, dialogue trees, Godot 4, Unity perf, Steam pages, jams & patch notes. |
| <img src="./mcp/faber-parent/icons/logo.svg" alt="Faber Parent" width="36" height="36" /> | **[`faber-parent`](./mcp/faber-parent/README.md)** | Ready (11 skills) | Homework coaching, screen rules, chores, bedtime, kids parties, child-proofing, allowance, indoor games, school prep & teen chats. |
| <img src="./mcp/faber-nonprofit/icons/logo.svg" alt="Faber Nonprofit" width="36" height="36" /> | **[`faber-nonprofit`](./mcp/faber-nonprofit/README.md)** | Ready (11 skills) | Grant drafts, donor pitches, volunteers, impact reports, fundraisers, board packs, MOUs, surveys, event safety & org budgets. |
| <img src="./mcp/faber-music/icons/logo.svg" alt="Faber Music" width="36" height="36" /> | **[`faber-music`](./mcp/faber-music/README.md)** | Ready (11 skills) | Chord progressions, practice plans, song structure, lyric editing, mix checks, mastering prep, gig sheets, release rollouts & studio gear. |
| <img src="./mcp/faber-files/icons/logo.svg" alt="Faber Files" width="36" height="36" /> | **[`faber-files`](./mcp/faber-files/README.md)** | Ready (6 skills) | File organization, SHA-256 deduplication, dry-run batch renaming, disk-hog audits, folder cleanup & Zip-Slip safe archive packaging. |
| <img src="./mcp/faber-convert/icons/logo.svg" alt="Faber Convert" width="36" height="36" /> | **[`faber-convert`](./mcp/faber-convert/README.md)** | Ready (6 skills) | Lossless CSV/JSON/YAML/TOML conversion, GFM tables, ReDoS-safe regexes, cron expressions & IANA timezone/epoch math. |
| <img src="./mcp/faber-pdf/icons/logo.svg" alt="Faber PDF" width="36" height="36" /> | **[`faber-pdf`](./mcp/faber-pdf/README.md)** | Ready (6 skills) | PDF text/table extraction, lossless merging/splitting, AcroForm filling, metadata scrubbing, compression & print-ready export. |
| <img src="./mcp/faber-clip/icons/logo.svg" alt="Faber Clip" width="36" height="36" /> | **[`faber-clip`](./mcp/faber-clip/README.md)** | Ready (6 skills) | Reusable snippet vaults, semantic text diffs, paste/Unicode cleanup, automatic PII/secret redaction & structured quick notes. |
| <img src="./mcp/faber-qr/icons/logo.svg" alt="Faber QR" width="36" height="36" /> | **[`faber-qr`](./mcp/faber-qr/README.md)** | Ready (6 skills) | Spec-compliant QR payloads & sizing, Wi-Fi QR cards, cross-platform vCards, GA4 UTM link builders & dead-link auditing. |
| <img src="./mcp/faber-pkm/icons/logo.svg" alt="Faber PKM" width="36" height="36" /> | **[`faber-pkm`](./mcp/faber-pkm/README.md)** | Ready (11 skills) | Second-brain PKM: atomic notes, vault MOCs, book/podcast synthesis, ADRs, weekly reviews, OKRs, reading queues, flashcards & gap maps. |
| <img src="./mcp/faber-focus/icons/logo.svg" alt="Faber Focus" width="36" height="36" /> | **[`faber-focus`](./mcp/faber-focus/README.md)** | Ready (11 skills) | Deep work & anti-overwhelm: task triage, time-blocking, Pomodoro sprints, inbox zero, energy mapping, scope cutting, meeting pruning & shutdowns. |
| <img src="./mcp/faber-automate/icons/logo.svg" alt="Faber Automate" width="36" height="36" /> | **[`faber-automate`](./mcp/faber-automate/README.md)** | Ready (11 skills) | Workflow automation: Zapier/Make, n8n, Sheets Apps Script, email rules, form pipelines, HMAC webhooks, 3-2-1 backups, calendar sync, Notion DBs & prompt chains. |
| <img src="./mcp/faber-shop/icons/logo.svg" alt="Faber Shop" width="36" height="36" /> | **[`faber-shop`](./mcp/faber-shop/README.md)** | Ready (11 skills) | Smart buying, fake-listing checks, warranties, returns, aisle grocery lists, unit-price math, subscription audits, gifts, secondhand checks & sizing. |
| <img src="./mcp/faber-life-admin/icons/logo.svg" alt="Faber Life Admin" width="36" height="36" /> | **[`faber-life-admin`](./mcp/faber-life-admin/README.md)** | Ready (11 skills) | ID renewals, payday bill calendars, vital document vaults, insurance comparison, ICE binders, bank/telco disputes, moving & tax folders. |
| <img src="./mcp/faber-social/icons/logo.svg" alt="Faber Social" width="36" height="36" /> | **[`faber-social`](./mcp/faber-social/README.md)** | Ready (11 skills) | Everyday messages: tone checks, non-cliché congrats & condolences, RSVPs, group plans, polite favors, kind declines, neighbor notes & dates. |
| <img src="./mcp/faber-mind/icons/logo.svg" alt="Faber Mind" width="36" height="36" /> | **[`faber-mind`](./mcp/faber-mind/README.md)** | Ready (11 skills) | Everyday clarity (non-clinical): brain dumps, worry sorting, 10-10-10 decisions, burnout resets, digital detox, realistic mornings & habit restarts. |
| <img src="./mcp/faber-style/icons/logo.svg" alt="Faber Style" width="36" height="36" /> | **[`faber-style`](./mcp/faber-style/README.md)** | Ready (11 skills) | Capsule wardrobes, dress codes, ISO fabric care, shoe care, closet edits, carry-on packing, color pairing, tailoring checks & uniform prep. |
| <img src="./mcp/faber-elder/icons/logo.svg" alt="Faber Elder" width="36" height="36" /> | **[`faber-elder`](./mcp/faber-elder/README.md)** | Ready (11 skills) | Family elder care (non-medical): large-print med charts, fall audits, doctor-visit prep, shift handoffs, simple tech guides, scam shields & respite. |
| <img src="./mcp/faber-lang-learn/icons/logo.svg" alt="Faber Lang Learn" width="36" height="36" /> | **[`faber-lang-learn`](./mcp/faber-lang-learn/README.md)** | Ready (11 skills) | Practical language learning: survival phrases, interactive roleplay, plain grammar, pronunciation drills, context vocab, shadowing & 15-min routines. |
| <img src="./mcp/faber-hobby/icons/logo.svg" alt="Faber Hobby" width="36" height="36" /> | **[`faber-hobby`](./mcp/faber-hobby/README.md)** | Ready (11 skills) | Verified book/movie/boardgame picks, weekend DIY crafts, staycations, beginner sports, 30-day skills, journaling prompts, clubs & bucket lists. |
| <img src="./mcp/faber-product/icons/logo.svg" alt="Faber Product" width="36" height="36" /> | **[`faber-product`](./mcp/faber-product/README.md)** | Ready (11 skills) | Product strategy: 1-page PRDs, INVEST stories, Now/Next/Later roadmaps, competitor tear-downs, pricing tiers, churn diagnosis, onboarding & A/B tests. |
| <img src="./mcp/faber-data/icons/logo.svg" alt="Faber Data" width="36" height="36" /> | **[`faber-data`](./mcp/faber-data/README.md)** | Ready (11 skills) | Practical analytics & BI: KPI dashboards, cohort tables, funnel leaks, data cleaning, chart picking, unbiased surveys, A/B stats, SQL & exec briefs. |
| <img src="./mcp/faber-career/icons/logo.svg" alt="Faber Career" width="36" height="36" /> | **[`faber-career`](./mcp/faber-career/README.md)** | Ready (11 skills) | Career & freelancing: LinkedIn optimization, portfolio case studies, salary negotiation, cold outreach, promo packets, 30-60-90 plans & proposals. |
| <img src="./mcp/faber-writing/icons/logo.svg" alt="Faber Writing" width="36" height="36" /> | **[`faber-writing`](./mcp/faber-writing/README.md)** | Ready (11 skills) | High-craft writing: Diátaxis tech docs, API references, case studies, whitepapers, UX microcopy, plain-language rewrites, FAQs & multi-pass proofing. |
| <img src="./mcp/faber-cyber/icons/logo.svg" alt="Faber Cyber" width="36" height="36" /> | **[`faber-cyber`](./mcp/faber-cyber/README.md)** | Ready (11 skills) | Personal security: passkeys, phishing checks, 2FA migration, privacy locks, WPA3 Wi-Fi hardening, breach response, scam audits & safe device wiping. |
| <img src="./mcp/faber-home/icons/logo.svg" alt="Faber Home" width="36" height="36" /> | **[`faber-home`](./mcp/faber-home/README.md)** | Ready (11 skills) | Home care & savings: AC sizing/care, plumbing basics, kWh electric audits, mold fixes, safe pest IPM, appliance triage, water heaters & stain removal. |
| <img src="./mcp/faber-comm/icons/logo.svg" alt="Faber Comm" width="36" height="36" /> | **[`faber-comm`](./mcp/faber-comm/README.md)** | Ready (11 skills) | High-stakes comms: difficult talks, SBI feedback, conflict resolution, boundaries, BATNA negotiation, stakeholder updates, 1:1s & pitch Q&A. |
| <img src="./mcp/faber-devops/icons/logo.svg" alt="Faber DevOps" width="36" height="36" /> | **[`faber-devops`](./mcp/faber-devops/README.md)** | Ready (11 skills) | Production ops: Linux triage, Nginx configs, SSL/TLS, DNS & SPF/DKIM/DMARC, cloud bill audits, incident runbooks, postmortems, k8s, SSH & systemd. |
| <img src="./mcp/faber-debunk/icons/logo.svg" alt="Faber Debunk" width="36" height="36" /> | **[`faber-debunk`](./mcp/faber-debunk/README.md)** | Ready (11 skills) | Fact-checking & media literacy: SIFT viral checks, stat BS, clickbait audits, image context, study reading, quote tracing & family hoax replies. |
| <img src="./mcp/faber-think/icons/logo.svg" alt="Faber Think" width="36" height="36" /> | **[`faber-think`](./mcp/faber-think/README.md)** | Ready (11 skills) | Mental models & decision science: Fermi estimation, Bayes updates, EV math, game theory, 2nd-order effects, base rates, pre-mortems & TOC. |
| <img src="./mcp/faber-story/icons/logo.svg" alt="Faber Story" width="36" height="36" /> | **[`faber-story`](./mcp/faber-story/README.md)** | Ready (11 skills) | Fiction craft & tabletop RPGs: world bibles, character arcs, plot-hole audits, scene tension, magic rules, 4-line RPG NPCs & mystery clues. |
| <img src="./mcp/faber-memory/icons/logo.svg" alt="Faber Memory" width="36" height="36" /> | **[`faber-memory`](./mcp/faber-memory/README.md)** | Ready (11 skills) | Family history & legacy: grandparent interviews, family trees, photo archives, heirlooms, heirloom cookbooks, tape digitization & tributes. |
| <img src="./mcp/faber-spaces/icons/logo.svg" alt="Faber Spaces" width="36" height="36" /> | **[`faber-spaces`](./mcp/faber-spaces/README.md)** | Ready (11 skills) | Small-space & workspace design: desk ergonomics, micro-apartments, room acoustics, lighting layers, Bernoulli airflow, cables & creator studios. |
| <img src="./mcp/faber-civic/icons/logo.svg" alt="Faber Civic" width="36" height="36" /> | **[`faber-civic`](./mcp/faber-civic/README.md)** | Ready (11 skills) | Community & org governance: plain HOA/org bylaws, Robert's Rules, factual petitions, budget audits, town halls, FOI, fair elections & drills. |
| <img src="./mcp/faber-vintage/icons/logo.svg" alt="Faber Vintage" width="36" height="36" /> | **[`faber-vintage`](./mcp/faber-vintage/README.md)** | Ready (11 skills) | Thrifting & restoration: quality spotting, mechanical watches, Goldmine vinyl grading, wood restore, 35mm film cameras, cards & rust removal. |
| <img src="./mcp/faber-sky/icons/logo.svg" alt="Faber Sky" width="36" height="36" /> | **[`faber-sky`](./mcp/faber-sky/README.md)** | Ready (11 skills) | Astronomy & weather: Bortle stargazing, telescopes, ISO solar eclipses, cloud reading, tides/rips, heat index, typhoon radar & AQI/PM2.5. |
| <img src="./mcp/faber-craft-bar/icons/logo.svg" alt="Faber Craft Bar" width="36" height="36" /> | **[`faber-craft-bar`](./mcp/faber-craft-bar/README.md)** | Ready (11 skills) | Sensory craft: espresso dial-in, V60/pour-over, loose-leaf tea, coffee water, mocktails, grazing boards, spices, whetstones & cast iron. |
| <img src="./mcp/faber-green/icons/logo.svg" alt="Faber Green" width="36" height="36" /> | **[`faber-green`](./mcp/faber-green/README.md)** | Ready (11 skills) | Practical sustainability: repair-first triage, fire-safe e-waste, water/food cuts, greenwash audits, mending, rain barrels & commute math. |
| <img src="./mcp/faber-travel/icons/logo.svg" alt="Faber Travel" width="36" height="36" /> | **[`faber-travel`](./mcp/faber-travel/README.md)** | Ready (11 skills) | Stress-free travel: neighborhood itineraries, visa prep, 7 kg packing, all-in flight math, daily budgets, transit, solo safety, layovers & jet lag. |
| <img src="./mcp/faber-wedding/icons/logo.svg" alt="Faber Wedding" width="36" height="36" /> | **[`faber-wedding`](./mcp/faber-wedding/README.md)** | Ready (11 skills) | Practical weddings: hidden-fee budget, 12-month & day-of run sheets, sincere vows, toasts, vendor vetting, guest-list math, seating & honeymoons. |
| <img src="./mcp/faber-beauty/icons/logo.svg" alt="Faber Beauty" width="36" height="36" /> | **[`faber-beauty`](./mcp/faber-beauty/README.md)** | Ready (11 skills) | No-hype grooming (non-medical): 3-step skincare, active-combo checks, humid SPF, hair/scalp basics, shelf trim, fragrance, 5-min makeup & salon briefs. |
| <img src="./mcp/faber-baby/icons/logo.svg" alt="Faber Baby" width="36" height="36" /> | **[`faber-baby`](./mcp/faber-baby/README.md)** | Ready (11 skills) | First-year baby org (non-medical): hospital bag, AAP safe-sleep nursery, no-bloat registry, feed/diaper logs, starting solids, strollers & budgets. |
| <img src="./mcp/faber-host/icons/logo.svg" alt="Faber Host" width="36" height="36" /> | **[`faber-host`](./mcp/faber-host/README.md)** | Ready (11 skills) | Calm entertaining: make-ahead dinner menus, buffet flow, 15-min guest room, ice/drink math, allergy-safe labels, prep countdowns & 20-min cleanups. |
| <img src="./mcp/faber-biz-local/icons/logo.svg" alt="Faber Local Biz" width="36" height="36" /> | **[`faber-biz-local`](./mcp/faber-biz-local/README.md)** | Ready (11 skills) | Small-shop & home-biz ops: launch checklist, margin/break-even math, FIFO stock, supplier vet, clear listings, CS scripts, promo ROI, cashbox & PH permits. |
| <img src="./mcp/faber-speak/icons/logo.svg" alt="Faber Speak" width="36" height="36" /> | **[`faber-speak`](./mcp/faber-speak/README.md)** | Ready (11 skills) | Public speaking & hosting: emcee scripts, 3-min talks, 60-sec toasts, pre-stage nerve calm, story hooks, pause pacing, Q&A, eulogies & 30-sec intros. |
| <img src="./mcp/faber-commute/icons/logo.svg" alt="Faber Commute" width="36" height="36" /> | **[`faber-commute`](./mcp/faber-commute/README.md)** | Ready (11 skills) | Everyday getting around: commute routes, light bag kit, road trips, fair fuel splits, rain/flood survival, night safety, airport flow & lost-bag PIR claims. |
| <img src="./mcp/faber-phone-help/icons/logo.svg" alt="Faber Phone Help" width="36" height="36" /> | **[`faber-phone-help`](./mcp/faber-phone-help/README.md)** | Ready (11 skills) | Plain-English smartphone help: full storage, battery drain, phone transfers, lag, photo backups, spam/popups, hotspots, app billing, calls & lost phones. |
| <img src="./mcp/faber-pc-help/icons/logo.svg" alt="Faber PC Help" width="36" height="36" /> | **[`faber-pc-help`](./mcp/faber-pc-help/README.md)** | Ready (11 skills) | Plain-English Windows & Mac help: slow laptops, offline printers, Wi-Fi fixes, downloads/ZIPs, safe updates, TV/projectors, Zoom audio, scam popups & USBs. |
| <img src="./mcp/faber-office-easy/icons/logo.svg" alt="Faber Office Easy" width="36" height="36" /> | **[`faber-office-easy`](./mcp/faber-office-easy/README.md)** | Ready (11 skills) | Google & Office made easy: Docs/Word formatting, Sheets/Excel totals, safe Drive links, Gmail tips, clean Slides, Forms, PDF signing, phone scans & cloud space. |
| <img src="./mcp/faber-ai-easy/icons/logo.svg" alt="Faber AI Easy" width="36" height="36" /> | **[`faber-ai-easy`](./mcp/faber-ai-easy/README.md)** | Ready (11 skills) | Zero-jargon AI literacy: simple prompting, privacy red-list, catching guesses, 10 daily uses, photo/voice tricks, ethical study, safe work use & fixing replies. |
| <img src="./mcp/faber-online-life/icons/logo.svg" alt="Faber Online Life" width="36" height="36" /> | **[`faber-online-life`](./mcp/faber-online-life/README.md)** | Ready (11 skills) | Everyday digital life: e-wallets & QR safety, debit vs virtual cards, locked-account recovery, Smart TVs, smart plugs, gov portals, social privacy & deliveries. |
| <img src="./mcp/faber-git/icons/logo.svg" alt="Faber Git" width="36" height="36" /> | **[`faber-git`](./mcp/faber-git/README.md)** | Ready (Local MCP) | Local Git & worktree ops: status, diff stat, branch/stash inspector, conflict triage & safe commit prep. |
| <img src="./mcp/faber-test/icons/logo.svg" alt="Faber Test" width="36" height="36" /> | **[`faber-test`](./mcp/faber-test/README.md)** | Ready (Local MCP) | Local test runner MCP: auto-detects Vitest, Jest, Playwright, Pytest, Go & Cargo runners and test files. |
| <img src="./mcp/faber-deps/icons/logo.svg" alt="Faber Deps" width="36" height="36" /> | **[`faber-deps`](./mcp/faber-deps/README.md)** | Ready (Local MCP) | Local dependency auditor MCP: scans manifests/lockfiles for vulnerabilities, outdated majors & bloat. |
| <img src="./mcp/faber-perf/icons/logo.svg" alt="Faber Perf" width="36" height="36" /> | **[`faber-perf`](./mcp/faber-perf/README.md)** | Ready (Local MCP) | Local benchmark MCP: measures localhost HTTP `min/p50/p95/max` latency & guides CPU/memory profiling. |
| <img src="./mcp/faber-mock/icons/logo.svg" alt="Faber Mock" width="36" height="36" /> | **[`faber-mock`](./mcp/faber-mock/README.md)** | Ready (Local MCP) | Local mock API MCP: scans OpenAPI/JSON specs for offline mock routes & failure-mode testing. |
| <img src="./mcp/faber-media/icons/logo.svg" alt="Faber Media" width="36" height="36" /> | **[`faber-media`](./mcp/faber-media/README.md)** | Ready (Local MCP) | Local media pipeline MCP: flags oversized local images/videos & guides FFmpeg/Sharp WebP/AVIF/MP4 optimization. |
| <img src="./mcp/faber-ssh/icons/logo.svg" alt="Faber SSH" width="36" height="36" /> | **[`faber-ssh`](./mcp/faber-ssh/README.md)** | Ready (Local MCP) | Local SSH diagnostics MCP: lists `~/.ssh/config` host aliases safely (zero key exposure) & read-only remote checks. |
| <img src="./mcp/faber-cron/icons/logo.svg" alt="Faber Cron" width="36" height="36" /> | **[`faber-cron`](./mcp/faber-cron/README.md)** | Ready (Local MCP) | Local scheduler MCP: discovers project/OS cron, Task Scheduler, launchd & systemd timers cleanly. |
| <img src="./mcp/faber-ast/icons/logo.svg" alt="Faber AST" width="36" height="36" /> | **[`faber-ast`](./mcp/faber-ast/README.md)** | Ready (Local MCP) | Local codebase AST MCP: scans TS/JS/Py/Go/Rust files for size hotspots, exports & refactor plans. |
| <img src="./mcp/faber-schema/icons/logo.svg" alt="Faber Schema" width="36" height="36" /> | **[`faber-schema`](./mcp/faber-schema/README.md)** | Ready (Local MCP) | Local schema diff MCP: discovers OpenAPI/GraphQL/Prisma/JSON schemas & flags breaking API changes. |
| <img src="./mcp/faber-cert/icons/logo.svg" alt="Faber Cert" width="36" height="36" /> | **[`faber-cert`](./mcp/faber-cert/README.md)** | Ready (Local MCP) | Local HTTPS/TLS cert MCP: inspects peer cert expiry/SANs via Node TLS & guides clean `mkcert` setup. |
| <img src="./mcp/faber-bench-db/icons/logo.svg" alt="Faber Bench DB" width="36" height="36" /> | **[`faber-bench-db`](./mcp/faber-bench-db/README.md)** | Ready (Local MCP) | Local SQL query-plan MCP: lints slow SQL anti-patterns & guides safe `EXPLAIN ANALYZE` index tuning. |
| <img src="./mcp/faber-i18n/icons/logo.svg" alt="Faber i18n" width="36" height="36" /> | **[`faber-i18n`](./mcp/faber-i18n/README.md)** | Ready (Local MCP) | Local i18n auditor MCP: compares locale JSONs for missing/extra keys & broken placeholders. |
| <img src="./mcp/faber-backup/icons/logo.svg" alt="Faber Backup" width="36" height="36" /> | **[`faber-backup`](./mcp/faber-backup/README.md)** | Ready (Local MCP) | Local project snapshot MCP: computes SHA-256 manifests & clean exclude-aware backups before refactors. |
| <img src="./mcp/faber-arch/icons/logo.svg" alt="Faber Arch" width="36" height="36" /> | **[`faber-arch`](./mcp/faber-arch/README.md)** | Ready (11 skills) | System design & distributed architecture: system blueprints, DB modeling, caching, queues, rate limits, idempotency, outbox & ADRs. |
| <img src="./mcp/faber-sec-dev/icons/logo.svg" alt="Faber Sec Dev" width="36" height="36" /> | **[`faber-sec-dev`](./mcp/faber-sec-dev/README.md)** | Ready (11 skills) | AppSec engineering: OWASP audits, STRIDE threat models, Argon2id/AES-GCM crypto, RBAC, CSP headers, input validation, SSRF & incidents. |
| <img src="./mcp/faber-ai-eng/icons/logo.svg" alt="Faber AI Eng" width="36" height="36" /> | **[`faber-ai-eng`](./mcp/faber-ai-eng/README.md)** | Ready (11 skills) | Production LLM engineering: hybrid RAG, automated evals, fine-tuning decisions, tool schemas, prompt caching, guardrails & agent loops. |
| <img src="./mcp/faber-mobile/icons/logo.svg" alt="Faber Mobile" width="36" height="36" /> | **[`faber-mobile`](./mcp/faber-mobile/README.md)** | Ready (11 skills) | Mobile dev: React Native 60fps perf, Flutter arch, App/Play Store prep, push notifications, offline sync, deep links, crash triage & IAP. |
| <img src="./mcp/faber-qa-auto/icons/logo.svg" alt="Faber QA Auto" width="36" height="36" /> | **[`faber-qa-auto`](./mcp/faber-qa-auto/README.md)** | Ready (11 skills) | Automated QA: risk-based test plans, unit tests, Playwright E2E, API contracts, flaky-test fixes, k6 load testing & release gates. |
| <img src="./mcp/faber-marketing/icons/logo.svg" alt="Faber Marketing" width="36" height="36" /> | **[`faber-marketing`](./mcp/faber-marketing/README.md)** | Ready (11 skills) | Growth & marketing: ICP mapping, landing copy, ad angles, lifecycle emails, 30-day launches, copy audits, lead magnets & positioning. |
| <img src="./mcp/faber-photo/icons/logo.svg" alt="Faber Photo" width="36" height="36" /> | **[`faber-photo`](./mcp/faber-photo/README.md)** | Ready (11 skills) | Photography craft: exposure triangle, portrait lighting, DIY product shoots, phone photography, color grading, lens picks, RAW & print prep. |
| <img src="./mcp/faber-video/icons/logo.svg" alt="Faber Video" width="36" height="36" /> | **[`faber-video`](./mcp/faber-video/README.md)** | Ready (11 skills) | Video production: shot lists, edit pacing, B-roll plans, -14 LUFS audio, short-form hooks, YouTube retention, 3-pt lighting & exports. |
| <img src="./mcp/faber-fitness/icons/logo.svg" alt="Faber Fitness" width="36" height="36" /> | **[`faber-fitness`](./mcp/faber-fitness/README.md)** | Ready (11 skills) | Practical training (non-medical): progressive lifting, 5K ramp-up, 10-min mobility, warmups, home gym, form cues, protein math & race prep. |
| <img src="./mcp/faber-outdoor/icons/logo.svg" alt="Faber Outdoor" width="36" height="36" /> | **[`faber-outdoor`](./mcp/faber-outdoor/README.md)** | Ready (11 skills) | Hiking & camping: route plans, camp packing, Ten Essentials, offline trail nav, water treatment, Leave No Trace, weather turnarounds & solo hikes. |
| <img src="./mcp/faber-design-sys/icons/logo.svg" alt="Faber Design Sys" width="36" height="36" /> | **[`faber-design-sys`](./mcp/faber-design-sys/README.md)** | Ready (11 skills) | UI design systems: 3-tier tokens, type scales, spacing grids, composable component APIs, state matrices, dark mode, icon grids & motion specs. |
| <img src="./mcp/faber-ecom/icons/logo.svg" alt="Faber Ecom" width="36" height="36" /> | **[`faber-ecom`](./mcp/faber-ecom/README.md)** | Ready (11 skills) | E-commerce ops: PDP optimization, cart recovery, SKU naming, pick-pack SOPs, return policies, bundle math, UGC briefs, speed & unit econ. |
| <img src="./mcp/faber-sales/icons/logo.svg" alt="Faber Sales" width="36" height="36" /> | **[`faber-sales`](./mcp/faber-sales/README.md)** | Ready (11 skills) | Consultative B2B & freelance sales: discovery calls, objection handling, tailored demos, follow-ups, qualification, renewals, RFPs & win/loss. |
| <img src="./mcp/faber-podcast/icons/logo.svg" alt="Faber Podcast" width="36" height="36" /> | **[`faber-podcast`](./mcp/faber-podcast/README.md)** | Ready (11 skills) | Podcasting: show concepts, outlines, guest prep, -16 LUFS mic chains, show notes, clip selection, sponsor kits, RSS launch & repurposing. |
| <img src="./mcp/faber-events/icons/logo.svg" alt="Faber Events" width="36" height="36" /> | **[`faber-events`](./mcp/faber-events/README.md)** | Ready (11 skills) | Live event ops: 1-page briefs, run-of-show, blind CFP rubrics, venue vetting, AV checks, fast check-in, sponsor decks, workshops & hackathons. |
| <img src="./mcp/faber-teach-tech/icons/logo.svg" alt="Faber Teach Tech" width="36" height="36" /> | **[`faber-teach-tech`](./mcp/faber-teach-tech/README.md)** | Ready (11 skills) | Tech education: backward-designed curricula, runnable code labs, objective rubrics, live-demo scripts, capstones, quizzes & PR feedback. |
| <img src="./mcp/faber-diy-wood/icons/logo.svg" alt="Faber DIY Wood" width="36" height="36" /> | **[`faber-diy-wood`](./mcp/faber-diy-wood/README.md)** | Ready (11 skills) | Woodworking & carpentry: kerf cut lists, joinery, lumber species, oil/poly finishes, saw safety, shop jigs, shelf sag math & glue-ups. |
| <img src="./mcp/faber-cycling/icons/logo.svg" alt="Faber Cycling" width="36" height="36" /> | **[`faber-cycling`](./mcp/faber-cycling/README.md)** | Ready (11 skills) | Bicycle commuting & repair: DIY bike fit, chain lube, roadside flats, brake tuning, derailleur indexing, bike buying, touring & night lights. |
| <img src="./mcp/faber-chess/icons/logo.svg" alt="Faber Chess" width="36" height="36" /> | **[`faber-chess`](./mcp/faber-chess/README.md)** | Ready (11 skills) | Chess improvement: human-first game reviews, tactics drills, opening plans, practical endgames, blunder checks, clock management & OTB prep. |
| <img src="./mcp/faber-baking/icons/logo.svg" alt="Faber Baking" width="36" height="36" /> | **[`faber-baking`](./mcp/faber-baking/README.md)** | Ready (11 skills) | Artisan bread & pastry science: baker's percentages, starter care, temp-driven bulk fermentation, crumb reading, lamination, choux & tempering. |
| <img src="./mcp/faber-sysinfo/icons/logo.svg" alt="Faber SysInfo" width="36" height="36" /> | **[`faber-sysinfo`](./mcp/faber-sysinfo/README.md)** | Ready (Local MCP) | Local system & dev-runtime MCP: OS, CPU/RAM, installed Node/Bun/Python/Go/Rust/Docker/Git versions & cache cleanup. |
| <img src="./mcp/faber-regex/icons/logo.svg" alt="Faber Regex" width="36" height="36" /> | **[`faber-regex`](./mcp/faber-regex/README.md)** | Ready (Local MCP) | Local regex tester MCP: runs regexes on real local files/samples with capture groups & ReDoS warnings. |
| <img src="./mcp/faber-openapi/icons/logo.svg" alt="Faber OpenAPI" width="36" height="36" /> | **[`faber-openapi`](./mcp/faber-openapi/README.md)** | Ready (Local MCP) | Local OpenAPI client MCP: parses local OpenAPI/Swagger JSON specs into endpoint lists & typed fetch/curl clients. |
| <img src="./mcp/faber-fonts/icons/logo.svg" alt="Faber Fonts" width="36" height="36" /> | **[`faber-fonts`](./mcp/faber-fonts/README.md)** | Ready (Local MCP) | Local font auditor MCP: scans `.woff2`/`.ttf`/`.otf` weights, flags unsubsetted bloat (>100 KB) & builds clean `@font-face`. |
| <img src="./mcp/faber-scaffold/icons/logo.svg" alt="Faber Scaffold" width="36" height="36" /> | **[`faber-scaffold`](./mcp/faber-scaffold/README.md)** | Ready (Local MCP) | Local project hygiene MCP: checks missing `README`, `LICENSE`, `.gitignore`, `.editorconfig`, `.env.example` & CI. |
| <img src="./mcp/faber-diff/icons/logo.svg" alt="Faber Diff" width="36" height="36" /> | **[`faber-diff`](./mcp/faber-diff/README.md)** | Ready (Local MCP) | Local config diff MCP: compares two local JSON configs structurally (added/removed/changed) with automatic secret masking. |
| <img src="./mcp/faber-cloud/icons/logo.svg" alt="Faber Cloud" width="36" height="36" /> | **[`faber-cloud`](./mcp/faber-cloud/README.md)** | Ready (11 skills) | Cloud infrastructure & FinOps: IAM OIDC, VPC subnetting, S3/R2 security, CDN caching, serverless, Terraform, DR & zero-trust. |
| <img src="./mcp/faber-data-eng/icons/logo.svg" alt="Faber Data Eng" width="36" height="36" /> | **[`faber-data-eng`](./mcp/faber-data-eng/README.md)** | Ready (11 skills) | Data engineering: idempotent ETL/ELT, dbt staging/marts, CDC streaming, Parquet tuning, data quality, lakehouse, Airflow & backfills. |
| <img src="./mcp/faber-rust-go/icons/logo.svg" alt="Faber Rust & Go" width="36" height="36" /> | **[`faber-rust-go`](./mcp/faber-rust-go/README.md)** | Ready (11 skills) | Systems programming: Rust borrow checker, Go concurrency, WebAssembly, crisp CLIs, gRPC/Protobuf, memory layout, Tokio & tiny bins. |
| <img src="./mcp/faber-ux-res/icons/logo.svg" alt="Faber UX Res" width="36" height="36" /> | **[`faber-ux-res`](./mcp/faber-ux-res/README.md)** | Ready (11 skills) | UX research & IA: Mom-Test interviews, 5-user usability tests, card sorting, journey maps, sitemaps, JTBD, heuristics & synthesis. |
| <img src="./mcp/faber-freelance/icons/logo.svg" alt="Faber Freelance" width="36" height="36" /> | **[`faber-freelance`](./mcp/faber-freelance/README.md)** | Ready (11 skills) | Solo-studio & consulting ops: monthly retainers, change orders, true rate math, crisp SOWs, kickoff, red flags, handoffs & tax reserves. |
| <img src="./mcp/faber-3d-art/icons/logo.svg" alt="Faber 3D Art" width="36" height="36" /> | **[`faber-3d-art`](./mcp/faber-3d-art/README.md)** | Ready (11 skills) | 3D art & Blender: quad topology, UV unwrapping, PBR materials, rigging/weights, normal baking, LODs, AgX lighting & glTF/FBX exports. |
| <img src="./mcp/faber-swim-tri/icons/logo.svg" alt="Faber Swim & Tri" width="36" height="36" /> | **[`faber-swim-tri`](./mcp/faber-swim-tri/README.md)** | Ready (11 skills) | Swimming & triathlon (non-medical): freestyle drag fixes, bilateral breathing, drills, open-water safety, sprint tri, T1/T2 & fueling. |
| <img src="./mcp/faber-aquatic/icons/logo.svg" alt="Faber Aquatic" width="36" height="36" /> | **[`faber-aquatic`](./mcp/faber-aquatic/README.md)** | Ready (11 skills) | Planted aquariums & ponds: aquascaping, CO2 balance, root-cause algae fixes, fish compatibility, bio-filters, shrimp tanks & tank moves. |
| <img src="./mcp/faber-plant-in/icons/logo.svg" alt="Faber Plant In" width="36" height="36" /> | **[`faber-plant-in`](./mcp/faber-plant-in/README.md)** | Ready (11 skills) | Indoor houseplants: light assessment, overwatering fixes, chunky aroid soil, node propagation, pests, orchids, terrariums & pet-safe picks. |
| <img src="./mcp/faber-board-rpg/icons/logo.svg" alt="Faber Board & RPG" width="36" height="36" /> | **[`faber-board-rpg`](./mcp/faber-board-rpg/README.md)** | Ready (11 skills) | Tabletop design & RPGs: fast prototypes, dice/card math, clear rulebooks, miniature priming/painting/basing, Session Zero & pacing. |
| <img src="./mcp/faber-print-shop/icons/logo.svg" alt="Faber Print Shop" width="36" height="36" /> | **[`faber-print-shop`](./mcp/faber-print-shop/README.md)** | Ready (11 skills) | Printing shop ops & prepress (flat print-ready templates): CMYK/bleed/DPI, tarps, die-cut stickers, costing, GSM stocks, biz cards & proofs. |
| <img src="./mcp/faber-apparel/icons/logo.svg" alt="Faber Apparel" width="36" height="36" /> | **[`faber-apparel`](./mcp/faber-apparel/README.md)** | Ready (11 skills) | Custom clothing & jerseys (flat panels): full-sublimation jerseys, DTF vs screen/embroidery, size grading, fabrics, heat press & placement. |
| <img src="./mcp/faber-id-merch/icons/logo.svg" alt="Faber ID & Merch" width="36" height="36" /> | **[`faber-id-merch`](./mcp/faber-id-merch/README.md)** | Ready (11 skills) | IDs, lanyards & merch (flat wraps/strips): CR80 PVC IDs, sublimated ID laces, 11oz/15oz mugs, tumblers, totes/caps, corporate swag & CSV merge. |
| <img src="./mcp/faber-celebrate/icons/logo.svg" alt="Faber Celebrate" width="36" height="36" /> | **[`faber-celebrate`](./mcp/faber-celebrate/README.md)** | Ready (11 skills) | Celebrations & event printables (flat templates): invites, backdrops, toppers/labels, certificates, debuts, baptisms, fiestas & memorials. |
| <img src="./mcp/faber-logo-seal/icons/logo.svg" alt="Faber Logo & Seal" width="36" height="36" /> | **[`faber-logo-seal`](./mcp/faber-logo-seal/README.md)** | Ready (11 skills) | All logos & official seals (flat 2D vector SVGs): barangay/LGU/school seals, formal crests, wordmarks, esports mascots, stamps & vector packs. |
| <img src="./mcp/faber-merch-design/icons/logo.svg" alt="Faber Merch Design" width="36" height="36" /> | **[`faber-merch-design`](./mcp/faber-merch-design/README.md)** | Ready (11 skills) | Graphic design for print & apparel (flat art first): jersey graphics, shirt art, roadside tarps, print fonts/colors, patterns & Canva export. |
| <img src="./mcp/faber-souvenirs/icons/logo.svg" alt="Faber Souvenirs" width="36" height="36" /> | **[`faber-souvenirs`](./mcp/faber-souvenirs/README.md)** | Ready (11 skills) | Calendars & event giveaways (flat templates): wall/desk/pocket calendars, planners, fans, umbrellas, keychains/pins, plaques & backing cards. |
| <img src="./mcp/faber-id-photo/icons/logo.svg" alt="Faber ID Photo" width="36" height="36" /> | **[`faber-id-photo`](./mcp/faber-id-photo/README.md)** | Ready (11 skills) | 2×2, 1×1, passport/visa & formal attire ID photos (strict real-face identity lock + flat 300 DPI / 4R sheets): American coat/suit, women's blazer, colored collared shirt, Barong Tagalog, Filipiniana, graduation toga & natural retouch. |
| <img src="./mcp/faber-headshot/icons/logo.svg" alt="Faber Headshot" width="36" height="36" /> | **[`faber-headshot`](./mcp/faber-headshot/README.md)** | Ready (11 skills) | Corporate headshots & appearance styling: LinkedIn/exec portraits, work/school uniform IDs, hair/glasses cleanup, studio backdrops, pose coaching, skin-tone color matching, team specs & DIY phone capture prep. |
| <img src="./mcp/faber-doc-digitize/icons/logo.svg" alt="Faber Doc Digitize" width="36" height="36" /> | **[`faber-doc-digitize`](./mcp/faber-doc-digitize/README.md)** | Ready (11 skills) | Physical paper-to-digital digitization (high-res non-pixelated 300–600 DPI / vector): dewarp/flatten phone scans, transparent signature PNG/SVG extraction, faithful retype, handwriting OCR, tables, fillable forms, stamps & ID scan sheets. |
| <img src="./mcp/faber-doc-tools/icons/logo.svg" alt="Faber Doc Tools" width="36" height="36" /> | **[`faber-doc-tools`](./mcp/faber-doc-tools/README.md)** | Ready (11 skills) | Everyday document tools: true permanent PII redaction, security watermarks, crisp portal PDF compression, official A4/Letter templates, mail-merge, layout-preserving translation, Bates numbering, flightcheck & ISO 19005 PDF/A archiving. |
| <img src="./mcp/faber-browser/icons/logo.svg" alt="Faber Browser" width="36" height="36" /> | **[`faber-browser`](./mcp/faber-browser/README.md)** | Ready (`v4.3.0`, MV3 ext + 28 tools) | Dual-mode (local stdio + dedicated **[`faber-browser-server/`](./faber-browser-server/README.md)** relay) browser controller with format-preserving multi-line typing/pasting, paragraph format verification, auto-refresh on stuck loading tabs, auto-hiding cursor, clean screenshots with download, universal `browser_open_site`, split-screen & upfront allow-all + critical-task gate. |

---

## Skills, Rules & Prompts (1,218 Skills)

Everything an AI agent (or human developer) needs lives centrally at the repo root and is automatically bundled into the **Antigravity plugin** (`~/.gemini/config/plugins/faber-mcp/skills/`) and synced to **Claude Code** (`~/.claude/skills/`) and **Codex** (`~/.agents/skills/`) by `install.ps1` / `install.sh`:

- **[`PROMPTS.md`](./PROMPTS.md)** — Ready-to-use copy-paste prompts for every Faber MCP server.
- **[`AGENTS.md`](./AGENTS.md)** — Clear repository guide for AI coding agents editing this monorepo.
- **[`rules/AGENTS.md`](./rules/AGENTS.md)** — Runtime safety & confirm-first rules bundled with plugin installs.

### MCP Server Skills (5)
| Logo | Skill | Purpose |
| :---: | :--- | :--- |
| <img src="./mcp/faber-sql/icons/logo.svg" alt="faber-sql" width="28" height="28" /> | [`faber-sql`](./skills/faber-sql/SKILL.md) | Detect, inspect, query, migrate & back up local SQL databases |
| <img src="./mcp/faber-nosql/icons/logo.svg" alt="faber-nosql" width="28" height="28" /> | [`faber-nosql`](./skills/faber-nosql/SKILL.md) | Inspect local MongoDB, Redis/Valkey & JSON document/KV stores |
| <img src="./mcp/faber-api/icons/logo.svg" alt="faber-api" width="28" height="28" /> | [`faber-api`](./skills/faber-api/SKILL.md) | Test local HTTP/REST/GraphQL endpoints, routes & schema diffs |
| <img src="./mcp/faber-env/icons/logo.svg" alt="faber-env" width="28" height="28" /> | [`faber-env`](./skills/faber-env/SKILL.md) | Audit, diff, sync & protect local `.env` files (masked by default) |
| <img src="./mcp/faber-seed/icons/logo.svg" alt="faber-seed" width="28" height="28" /> | [`faber-seed`](./skills/faber-seed/SKILL.md) | Snapshot, diff, anonymize & seed local databases with fake data |

### Workflow, Engineering & Hygiene Skills (10)
| Logo | Skill | Purpose |
| :---: | :--- | :--- |
| <img src="./skills/agent-optimizer/logo.svg" alt="agent-optimizer" width="28" height="28" /> | [`agent-optimizer`](./skills/agent-optimizer/SKILL.md) | Chop large tasks into phased steps to save tokens & context |
| <img src="./skills/anti-slop/logo.svg" alt="anti-slop" width="28" height="28" /> | [`anti-slop`](./skills/anti-slop/SKILL.md) | Audit code/UI for AI slop and report before fixing |
| <img src="./skills/cicd-master/logo.svg" alt="cicd-master" width="28" height="28" /> | [`cicd-master`](./skills/cicd-master/SKILL.md) | Build GitHub Actions & `CiCd/` pipelines, tests, scans, deploy & rollback |
| <img src="./skills/faber-graphics/logo.svg" alt="faber-graphics" width="28" height="28" /> | [`faber-graphics`](./skills/faber-graphics/SKILL.md) | Plan & create tailored SVGs, logos, icons, diagrams & visuals |
| <img src="./skills/faber-plan/logo.svg" alt="faber-plan" width="28" height="28" /> | [`faber-plan`](./skills/faber-plan/SKILL.md) | Create verified Pyramid Prompt Plan & `implementation_plan.md` before coding |
| <img src="./skills/git-astra/logo.svg" alt="git-astra" width="28" height="28" /> | [`git-astra`](./skills/git-astra/SKILL.md) | Professionalize Git & GitHub repos (branches, README, AGENTS.md, CI/CD) |
| <img src="./skills/masterize-command/logo.svg" alt="masterize-command" width="28" height="28" /> | [`masterize-command`](./skills/masterize-command/SKILL.md) | Enforce official, up-to-date CLI commands instead of hand-writing boilerplate |
| <img src="./skills/secret-injector/logo.svg" alt="secret-injector" width="28" height="28" /> | [`secret-injector`](./skills/secret-injector/SKILL.md) | Safely write API keys/env vars into `.env` files via self-deleting script |
| <img src="./skills/seo-master/logo.svg" alt="seo-master" width="28" height="28" /> | [`seo-master`](./skills/seo-master/SKILL.md) | Add complete technical & on-page SEO (metadata, JSON-LD, OG, sitemap, robots) |
| <img src="./skills/code-basic/logo.svg" alt="code-basic" width="28" height="28" /> | [`code-basic`](./skills/code-basic/SKILL.md) | Lightweight web apps with HTML, Vanilla JS, CSS/Tailwind/Bootstrap & PHP |
| <img src="./skills/faber-mockup/logo.svg" alt="faber-mockup" width="28" height="28" /> | [`faber-mockup`](./skills/faber-mockup/SKILL.md) | Free, watermark-free stock images matched to person name/gender & product |
| <img src="./skills/faber-img-protect/logo.svg" alt="faber-img-protect" width="28" height="28" /> | [`faber-img-protect`](./skills/faber-img-protect/SKILL.md) | One centralized utility making images non-clickable & download-deterrent |
| <img src="./skills/faber-literal/logo.svg" alt="faber-literal" width="28" height="28" /> | [`faber-literal`](./skills/faber-literal/SKILL.md) | Selective strict fact-check mode (triggered by `"tell me literally"`, fact-checks, thesis/capstone, audits, contracts, gov docs) |

### Full-Stack Project Builder Skills (7)
| Logo | Skill | Stack |
| :---: | :--- | :--- |
| <img src="./skills/create-web/logo.svg" alt="create-web" width="28" height="28" /> | [`create-web`](./skills/create-web/SKILL.md) | Custom stack chosen by the user with approval plan |
| <img src="./skills/faber-web/logo.svg" alt="faber-web" width="28" height="28" /> | [`faber-web`](./skills/faber-web/SKILL.md) | Next.js + Bun + Django (Python) + Supabase + MongoDB |
| <img src="./skills/astro-web/logo.svg" alt="astro-web" width="28" height="28" /> | [`astro-web`](./skills/astro-web/SKILL.md) | Next.js + Bun + Rust (Axum) + Supabase + MongoDB |
| <img src="./skills/nexus-web/logo.svg" alt="nexus-web" width="28" height="28" /> | [`nexus-web`](./skills/nexus-web/SKILL.md) | Next.js + Bun + Express (TypeScript) + Supabase + MongoDB |
| <img src="./skills/velled-web/logo.svg" alt="velled-web" width="28" height="28" /> | [`velled-web`](./skills/velled-web/SKILL.md) | Next.js + Bun + Laravel (PHP) + Supabase + MongoDB |
| <img src="./skills/solace-web/logo.svg" alt="solace-web" width="28" height="28" /> | [`solace-web`](./skills/solace-web/SKILL.md) | Next.js + Bun + ASP.NET Core (C#) + Supabase + MongoDB |
| <img src="./skills/machiato-web/logo.svg" alt="machiato-web" width="28" height="28" /> | [`machiato-web`](./skills/machiato-web/SKILL.md) | Next.js + Bun + Spring Boot (Java) + Supabase + MongoDB |

---

## Supported Agents

| Agent / IDE / CLI | Flag | Default Config File | Template |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `antigravity` | `~/.gemini/config/plugins/faber-mcp/mcp_config.json` | [antigravity.json](./configs/antigravity.json) |
| **Claude Code** | `claude-code` | `~/.claude.json` | [claude-code.json](./configs/claude-code.json) |
| **Claude Desktop** | `claude-desktop` | `%APPDATA%/Claude/claude_desktop_config.json` | [claude-desktop.json](./configs/claude-desktop.json) |
| **Cursor** | `cursor` | `~/.cursor/mcp.json` | [cursor.json](./configs/cursor.json) |
| **Windsurf** | `windsurf` | `~/.codeium/windsurf/mcp_config.json` | [windsurf.json](./configs/windsurf.json) |
| **Gemini CLI** | `gemini` | `~/.gemini/settings.json` | [gemini-cli.json](./configs/gemini-cli.json) |
| **OpenAI Codex CLI** | `codex` | `~/.codex/config.toml` | [codex.toml](./configs/codex.toml) |
| **GitHub Copilot (VS Code)** | `copilot` | `Code/User/mcp.json` | [copilot-vscode.json](./configs/copilot-vscode.json) |
| **Cline** | `cline` | `saoudrizwan.claude-dev/settings/cline_mcp_settings.json` | [cline.json](./configs/cline.json) |
| **Roo Code** | `roo-code` | `rooveterinaryinc.roo-cline/settings/mcp_settings.json` | [roo-code.json](./configs/roo-code.json) |
| **Devin (IDE / CLI)** | `devin` | `%APPDATA%/devin/mcp_config.json` & Windsurf config | [devin.json](./configs/devin.json) |
| **OpenCode** | `opencode` | `~/.config/opencode/opencode.json` | [opencode.json](./configs/opencode.json) |
| **Continue** | `continue` | `~/.continue/config.json` | [continue.json](./configs/continue.json) |
| **Zed** | `zed` | `~/.config/zed/settings.json` | [zed.json](./configs/zed.json) |
| **Any Other MCP Agent** | `custom` | Pass `--config <path>` / `-ConfigPath <path>` | — |

---

## Development

```bash
git clone https://github.com/alter-syno/faber-mcp.git
cd faber-mcp

# Build & smoke-test faber-sql
npm run build:sql
npm run smoke:sql
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a PR.

## License

Free and open source under the [MIT License](./LICENSE).
