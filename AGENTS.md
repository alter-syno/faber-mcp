# AGENTS.md — Faber MCP Guide for AI Coding Agents

This file tells AI coding agents how the **Faber MCP** monorepo (**158 MCP & suite packages**, **1,218 skills** — **1,186 web-accessible**, **32 local-only**) is organized, how to make changes safely, and how to use the suite correctly.

---

## 1. Repository Layout

```text
faber-mcp/
├── install.ps1             # Centralized, selectable installer (Windows PowerShell 5.1+ / 7+)
├── install.sh              # Centralized, selectable installer (macOS / Linux)
├── configs/                # MCP JSON/TOML templates for all 14 supported agents
├── plugin.json             # Root Antigravity all-in-one plugin manifest
├── .claude-plugin/         # Claude Code / Claude Web plugin manifest
├── .cursor-plugin/         # Cursor plugin manifest
├── gemini-extension.json   # Gemini CLI extension manifest
├── rules/
│   └── AGENTS.md           # Runtime safety, confirm-first & skill-routing rules
├── skills/                 # 1,218 bundled skills (1,186 web-accessible, 32 local-only)
├── server/                 # Remote Streamable HTTP gateway (/mcp, /mcp/<skill>, /skills)
├── faber-browser-server/            # Dedicated Rust/Axum WebSocket relay for Faber Browser
├── client/                 # Next.js + Bun + TS web library (https://fabermcp.vercel.app)
├── graph/                  # Faber Brain standalone Python + Tailwind knowledge graph (https://faber-brain.vercel.app)
├── PROMPTS.md              # Ready-to-use prompt library across all MCP suites
├── CHANGELOG.md            # Versioned release notes
├── icons/
│   ├── logo.svg            # Faber MCP master logo (+ logo.png 256×256)
│   └── agents/             # Supported AI agent badges
└── mcp/                    # 158 self-contained MCP & suite packages
```

---

## 2. MCP & Suite Packages (158)

| Group | Packages |
| :--- | :--- |
| **Databases & Seeding (4)** | `faber-sql` (MySQL/MariaDB/Postgres/SQLite), `faber-nosql` (MongoDB Compass/`mongosh`, Redis/Valkey, KV/Doc), `faber-migrate`, `faber-seed` (DB, logs, test fixtures, snapshots, anonymizer) |
| **Quality Assurance & Code Health (5)** | `faber-qa-design`, `faber-qa-server`, `faber-qa-database`, `faber-anti-slop`, `faber-clean-code` |
| **Architecture, Web, Dev & Deploy (7)** | `faber-mvc`, `faber-web`, `faber-wind`, `faber-utility`, `faber-documentation`, `faber-run-dev`, `faber-deploy` |
| **Media, Email, Auth & API (5)** | `faber-cloudinary`, `faber-brevo`, `faber-mail`, `faber-auth`, `faber-api` |
| **Local Runtime, Env & Workflow (8)** | `faber-env`, `faber-ports`, `faber-docker`, `faber-logs`, `faber-assets`, `faber-motion`, `faber-optimizer`, `faber-phase` |
| **Education & Work Suites (3)** | `faber-student` (9), `faber-teacher` (6), `faber-work` (13 incl. `faber-gov`) |
| **Everyday & Specialist Suites (7)** | `faber-finance` (10), `faber-creator` (10), `faber-legal-plain` (10), `faber-health-info` (10), `faber-accessibility` (10), `faber-translate` (10), `faber-studio` (11) |
| **Real-World Domain Suites (10)** | `faber-hardware` (11), `faber-agri` (11), `faber-pets` (11), `faber-auto` (11), `faber-food` (11), `faber-realty` (11), `faber-games` (11), `faber-parent` (11), `faber-nonprofit` (11), `faber-music` (11) |
| **Utility Suites (5)** | `faber-files` (6), `faber-convert` (6), `faber-pdf` (6), `faber-clip` (6), `faber-qr` (6) |
| **Productivity Suites (3)** | `faber-pkm` (11), `faber-focus` (11), `faber-automate` (11) |
| **Everyday People Suites (8)** | `faber-shop` (11), `faber-life-admin` (11), `faber-social` (11), `faber-mind` (11), `faber-style` (11), `faber-elder` (11), `faber-lang-learn` (11), `faber-hobby` (11) |
| **Product, Career, Home & Ops Suites (8)** | `faber-product` (11), `faber-data` (11), `faber-career` (11), `faber-writing` (11), `faber-cyber` (11), `faber-home` (11), `faber-comm` (11), `faber-devops` (11) |
| **Unique Specialist Suites (10)** | `faber-debunk` (11), `faber-think` (11), `faber-story` (11), `faber-memory` (11), `faber-spaces` (11), `faber-civic` (11), `faber-vintage` (11), `faber-sky` (11), `faber-craft-bar` (11), `faber-green` (11) |
| **Non-Tech Everyday Suites (8)** | `faber-travel` (11), `faber-wedding` (11), `faber-beauty` (11), `faber-baby` (11), `faber-host` (11), `faber-biz-local` (11), `faber-speak` (11), `faber-commute` (11) |
| **Non-Techy Guide Suites (5)** | `faber-phone-help` (11), `faber-pc-help` (11), `faber-office-easy` (11), `faber-ai-easy` (11), `faber-online-life` (11) |
| **Local Dev & Ops MCPs (20, local-only)** | `faber-git`, `faber-test`, `faber-deps`, `faber-perf`, `faber-mock`, `faber-media`, `faber-ssh`, `faber-cron`, `faber-ast`, `faber-schema`, `faber-cert`, `faber-bench-db`, `faber-i18n`, `faber-backup`, `faber-sysinfo`, `faber-regex`, `faber-openapi`, `faber-fonts`, `faber-scaffold`, `faber-diff` |
| **Engineering, Cloud, Data & UX Suites (11)** | `faber-arch` (11), `faber-sec-dev` (11), `faber-ai-eng` (11), `faber-mobile` (11), `faber-qa-auto` (11), `faber-design-sys` (11), `faber-cloud` (11), `faber-data-eng` (11), `faber-rust-go` (11), `faber-ux-res` (11), `faber-freelance` (11) |
| **Growth, Media & Education Suites (8)** | `faber-marketing` (11), `faber-ecom` (11), `faber-sales` (11), `faber-photo` (11), `faber-video` (11), `faber-podcast` (11), `faber-events` (11), `faber-teach-tech` (11) |
| **Fitness, Nature, 3D & Craft Suites (11)** | `faber-fitness` (11), `faber-outdoor` (11), `faber-diy-wood` (11), `faber-cycling` (11), `faber-chess` (11), `faber-baking` (11), `faber-3d-art` (11), `faber-swim-tri` (11), `faber-aquatic` (11), `faber-plant-in` (11), `faber-board-rpg` (11) |
| **Printing, Apparel, Logos & Souvenirs Suites (7)** | `faber-print-shop` (11), `faber-apparel` (11), `faber-id-merch` (11), `faber-celebrate` (11), `faber-logo-seal` (11), `faber-merch-design` (11), `faber-souvenirs` (11) |
| **ID Photos & Formal Headshots Suites (2)** | `faber-id-photo` (11), `faber-headshot` (11) |
| **Document Digitization & Tools Suites (2)** | `faber-doc-digitize` (11), `faber-doc-tools` (11) |

---

## 3. Core Principles

- **Zero-config local discovery**: Auto-detect local stacks before asking users for paths or ports.
- **Strict TypeScript ESM**: Source in `mcp/<server>/src/`, compiled output in `mcp/<server>/dist/`, smoke test in `src/test/smoke.ts`.
- **Safe by default**: Confirm-first flags on risky/destructive actions; secret masking in `.env`, auth, and connection tools; strict path confinement and read-only source access in `faber-student` / `faber-teacher` / `faber-work`.
- **Consistent branding**: Every package keeps `mcp/<server>/icons/logo.svg` (`#111113` rounded square, `#27272A` border, `#F4F4F5` strokes, colored diamond spark).
- **Web vs Local separation**: The 32 local-only skills (12 core local infra: `faber-api`, `faber-docker`, `faber-env`, `faber-logs`, `faber-mail`, `faber-migrate`, `faber-nosql`, `faber-ports`, `faber-run-dev`, `faber-seed`, `faber-sql`, `secret-injector` + 20 local Dev & Ops MCPs: `faber-git`, `faber-test`, `faber-deps`, `faber-perf`, `faber-mock`, `faber-media`, `faber-ssh`, `faber-cron`, `faber-ast`, `faber-schema`, `faber-cert`, `faber-bench-db`, `faber-i18n`, `faber-backup`, `faber-sysinfo`, `faber-regex`, `faber-openapi`, `faber-fonts`, `faber-scaffold`, `faber-diff`) are never exposed on the remote web gateway (`server/`).

---

## 4. Workflow When Editing This Repo

1. Run `bun install` from the repo root when adding workspace dependencies.
2. Build and smoke-test modified packages:
   ```bash
   bun --cwd mcp/<server> run build
   bun --cwd mcp/<server> run smoke
   ```
3. When adding or updating a server or skill:
   - Update `$ServerCatalog` in `install.ps1` and `ALL_SERVERS` / `server_desc()` / `resolve_servers()` in `install.sh`.
   - Mirror skills to root `skills/` and icons to `client/public/icons/`.
   - Update `README.md`, `PROMPTS.md`, `AGENTS.md`, `CHANGELOG.md`, `server/src/test/smoke.ts`, `client/src/data/catalog.json`, and `client/src/Tests/Catalog.test.ts`.
4. See [`rules/AGENTS.md`](./rules/AGENTS.md) for full runtime rules and [`PROMPTS.md`](./PROMPTS.md) for usage examples.
