# Changelog

## 6.4.0 — 2026-12-30

- **Added 2 Physical Document Digitization & Document Tools suites (`22` new web + local skills → `158` MCP & suite packages · `1,218` total skills: `1,186` web / `32` local-only):**
  - `faber-doc-digitize` (11): `faber-paper-flatten`, `faber-sig-extract` (transparent PNG + vector SVG of user's own signature), `faber-doc-retype`, `faber-handwrite-ocr`, `faber-table-scan`, `faber-form-digitize`, `faber-stamp-clean`, `faber-id-scan-prep`, `faber-book-deskew`, and `faber-doc-compare`.
  - `faber-doc-tools` (11): `faber-doc-redact` (true permanent PII scrubbing), `faber-doc-watermark`, `faber-doc-compress`, `faber-doc-template`, `faber-mail-merge`, `faber-doc-translate`, `faber-doc-bates`, `faber-doc-proof`, `faber-doc-archive` (ISO 19005 PDF/A-2b), and `faber-doc-auth-guide` (PH RA 8792 / A.M. No. 24-10-14-SC & US ESIGN Act Sec. 103 `[VERIFY]`).
  - Grounded in verified ISO 216 (`A4 2480×3508 px`, `Letter 2550×3300 px`, `Legal 2550×4200 px` @ 300 DPI) & ISO 19005 PDF/A standards, with 200+ combined lines per specialist skill, interactive Ask-First Q&A (`____` custom input), strict anti-forgery & zero-hallucination `[ILLEGIBLE]`/`[?]` rules, and zero AI slop.
- **Global High-Resolution & Anti-Pixelation Upgrade:** Added the **High-Resolution & Anti-Pixelation Mandate** (`>= 2048 px` / `300–600 DPI` or lossless vector `SVG`/`PDF`, sharp anti-aliased edges, zero pixelation/compression blocks) across **148 image, photo, print, logo, apparel, souvenir & design skills** (`293` `SKILL.md` files), `rules/AGENTS.md` (Golden Rule #10), and `server/src/index.ts`.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `157–158`), all root manifests, `server/` (`1,186` web skills), `client/` (`catalog.json`, `Catalog.test.ts`, SEO/OG metadata), `README.md`, `AGENTS.md`, `rules/AGENTS.md`, `PROMPTS.md`, and rebuilt **Faber Brain** (`graph/index.html`).

## 6.3.0 — 2026-12-30

- **Added 2 People Appearance, ID Photo & Corporate Headshot suites (`22` new web + local skills → `156` MCP & suite packages · `1,196` total skills: `1,164` web / `32` local-only):**
  - `faber-id-photo` (11): `faber-2x2-photo`, `faber-1x1-photo`, `faber-passport-pic`, `faber-coat-suit` (American coat/suit & tie), `faber-blazer-lady`, `faber-collar-shirt` (any colored polo/button-down), `faber-barong-attire` (Barong Tagalog & Modern Filipiniana), `faber-toga-grad`, `faber-id-retouch`, and `faber-id-sheet` (print-ready 4R/3R cut sheets).
  - `faber-headshot` (11): `faber-linkedin-pic`, `faber-exec-portrait`, `faber-uniform-id`, `faber-hair-groom`, `faber-glasses-fix`, `faber-bg-studio`, `faber-pose-angle`, `faber-color-tone`, `faber-team-headshot`, and `faber-photo-prep`.
  - **Strict Real-Face Identity Lock + Flat Print-Ready Output:** Grounded in verified official specs (`travel.state.gov` 2×2 in / 600–1200 px / 50–69% head height, ICAO 9303 35×45 mm, UKVI digital 600×750 px, PH DFA on-site biometric rules, and 4R 1200×1800 px @ 300 DPI print math), with 200+ combined lines per specialist skill, interactive Ask-First Q&A (`____` custom input), `[VERIFY]` agency checks, and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `155–156`), all root manifests, `server/` (`1,164` web skills), `client/` (`catalog.json`, `Catalog.test.ts`, SEO/OG metadata), `README.md`, `AGENTS.md`, `rules/AGENTS.md`, `PROMPTS.md`, and rebuilt **Faber Brain** (`graph/index.html`).

## 6.2.0 — 2026-12-30

- **Added 7 Printing, Custom Apparel, Official Logos/Seals, Merch Design, Celebrations & Souvenirs suites (`77` new web + local skills → `154` MCP & suite packages · `1,174` total skills: `1,142` web / `32` local-only):**
  - `faber-print-shop` (11), `faber-apparel` (11), `faber-id-merch` (11), `faber-celebrate` (11), `faber-logo-seal` (11), `faber-merch-design` (11), and `faber-souvenirs` (11).
  - **Flat Print-Ready Artwork Mandate:** Every skill explicitly enforces delivering **flat 2D saveable vector SVGs / 1:1 printable templates FIRST** (exact trim, bleed, safe-zone specs, zero 3D perspective/mockup-only output) so users and print shops can save and print directly.
  - Every specialist skill meets **200+ combined lines** (`SKILL.md` + `references/rules.md`), BOM-free UTF-8, with an interactive Ask-First Q&A Gate (clickable choices + optional free-text `____` input), strict online fact-checking (`[VERIFY]`), and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `148–154`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `server/src/index.ts`, `server/src/tools.ts`, `server/src/test/smoke.ts` (`1,142` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, `README.md`, `AGENTS.md`, `rules/AGENTS.md`, and rebuilt **Faber Brain** (`graph/index.html`).

## 6.1.0 — 2026-12-30

- **Crossed 1,000+ skills! Added 6 Local-PC Dev MCPs + 10 Web & Local Skill Suites (`116` new skills → `147` MCP & suite packages · `1,097` total skills: `1,065` web / `32` local-only):**
  - **6 Local-PC MCP Servers (real local stdio tools in `server/src/localSuite.ts`, local-only):** `faber-sysinfo`, `faber-regex`, `faber-openapi`, `faber-fonts`, `faber-scaffold`, and `faber-diff`.
  - **10 Web + Local Skill Suites (`110` skills, live on `/mcp` AND runnable locally over stdio):** `faber-cloud`, `faber-data-eng`, `faber-rust-go`, `faber-ux-res`, `faber-freelance`, `faber-3d-art`, `faber-swim-tri`, `faber-aquatic`, `faber-plant-in`, and `faber-board-rpg`.
  - Every new local MCP and specialist skill meets **200+ combined lines** (`SKILL.md` + `references/rules.md`), BOM-free UTF-8, with an interactive Ask-First Q&A Gate (clickable choices + optional free-text `____` input), strict online fact-checking (`[VERIFY]`), and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `132–147`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `server/src/skills.ts` (`32` local-only skills), `server/src/localSuite.ts`, `server/src/test/smoke.ts` (`1,065` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, `README.md`, `AGENTS.md`, `rules/AGENTS.md`, and rebuilt **Faber Brain** (`graph/index.html`).

## 6.0.0 — 2026-12-30

- **Added 14 Local-PC Dev/Ops MCP Servers + 20 Web & Local Skill Suites (`234` new skills → `131` MCP & suite packages · `981` total skills: `955` web / `26` local-only):**
  - **14 Local-PC MCP Servers (real local stdio tools in `server/src/localSuite.ts`, local-only):** `faber-git`, `faber-test`, `faber-deps`, `faber-perf`, `faber-mock`, `faber-media`, `faber-ssh`, `faber-cron`, `faber-ast`, `faber-schema`, `faber-cert`, `faber-bench-db`, `faber-i18n`, and `faber-backup`.
  - **20 Web + Local Skill Suites (`220` skills, runnable both on `/mcp` AND locally over stdio):** `faber-arch`, `faber-sec-dev`, `faber-ai-eng`, `faber-mobile`, `faber-qa-auto`, `faber-marketing`, `faber-photo`, `faber-video`, `faber-fitness`, `faber-outdoor`, `faber-design-sys`, `faber-ecom`, `faber-sales`, `faber-podcast`, `faber-events`, `faber-teach-tech`, `faber-diy-wood`, `faber-cycling`, `faber-chess`, and `faber-baking`.
  - Every new local MCP and specialist skill meets **200+ combined lines** (`SKILL.md` + `references/rules.md`), BOM-free UTF-8, with an interactive Ask-First Q&A Gate (clickable options + optional free-text `____` input), strict online fact-checking (`[VERIFY]`), and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `98–131`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `server/src/skills.ts` (`26` local-only skills), `server/src/localSuite.ts`, `server/src/test/smoke.ts` (`955` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, `README.md`, `AGENTS.md`, `rules/AGENTS.md`, and rebuilt **Faber Brain** (`graph/index.html`).

## 5.8.0 — 2026-12-30

- **Added 13 Non-Tech Everyday Life & Non-Techy Plain-Language Guide suites (`143` new skills → `97` MCP & suite packages · `747` total skills: `735` web / `12` local):**
  - **8 Non-Tech Everyday Suites (`88` skills):** `faber-travel`, `faber-wedding`, `faber-beauty`, `faber-baby`, `faber-host`, `faber-biz-local`, `faber-speak`, and `faber-commute`.
  - **5 Non-Techy Beginner Guide Suites (`55` skills):** `faber-phone-help`, `faber-pc-help`, `faber-office-easy`, `faber-ai-easy`, and `faber-online-life`.
  - Every specialist skill is **200+ combined lines** (`SKILL.md` + `references/rules.md`), BOM-free UTF-8, with an interactive Ask-First Q&A Gate (clickable choices + optional free-text input field), strict online fact-checking mandate (`[VERIFY]` live facts/prices/menus, zero guessing), and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `85–97`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `rules/AGENTS.md`, `AGENTS.md`, `README.md`, `server/src/test/smoke.ts` (`735` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, and rebuilt **Faber Brain** (`graph/index.html`).

## 5.7.0 — 2026-12-30

- **Added 10 unique specialist suites (`110` new skills → `84` MCP & suite packages · `604` total skills: `592` web / `12` local):** `faber-debunk`, `faber-think`, `faber-story`, `faber-memory`, `faber-spaces`, `faber-civic`, `faber-vintage`, `faber-sky`, `faber-craft-bar`, and `faber-green` (1 router + 10 specialist skills each, **200+ combined lines** per specialist skill, interactive Ask-First Q&A Gate with optional free-text input, strict online fact-checking mandate, zero AI slop).
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `75–84`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `rules/AGENTS.md`, `AGENTS.md`, `README.md`, `server/src/test/smoke.ts` (`592` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, and rebuilt **Faber Brain** (`graph/index.html`).

## 5.6.0 — 2026-12-30

- **Added 16 Everyday Life, Product, Data, Career, Writing, Cyber, Home, Comm & DevOps suites (`176` new skills → `74` MCP & suite packages · `494` total skills: `482` web / `12` local):**
  - **Everyday People Suites (8):** `faber-shop` (11), `faber-life-admin` (11), `faber-social` (11), `faber-mind` (11), `faber-style` (11), `faber-elder` (11), `faber-lang-learn` (11), `faber-hobby` (11).
  - **Product, Career, Home & Ops Suites (8):** `faber-product` (11), `faber-data` (11), `faber-career` (11), `faber-writing` (11), `faber-cyber` (11), `faber-home` (11), `faber-comm` (11), `faber-devops` (11).
  - Every specialist skill ships **200+ combined lines** of structured `SKILL.md` + `references/rules.md`, interactive Ask-First Q&A Gate with optional free-text input, strict online fact-checking mandate, and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `59–74`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `rules/AGENTS.md`, `AGENTS.md`, `README.md`, `server/src/test/smoke.ts` (`482` web skills), `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, and rebuilt **Faber Brain** (`graph/index.html`).

## 5.5.0 — 2026-12-30

- **Added 8 Productivity & Utility MCP suites (`63` new skills → `58` MCP & suite packages · `318` total skills: `306` web / `12` local):**
  - **Utility Suites (5):** `faber-files` (6), `faber-convert` (6), `faber-pdf` (6), `faber-clip` (6), `faber-qr` (6).
  - **Productivity Suites (3):** `faber-pkm` (11), `faber-focus` (11), `faber-automate` (11).
  - Every specialist skill ships **200+ combined lines** of structured `SKILL.md` + `references/rules.md`, interactive Ask-First Q&A Gate with optional free-text input, strict online fact-checking mandate, and zero AI slop.
- **Synced entire monorepo:** Updated `install.ps1` / `install.sh` (items `51–58`), `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `rules/AGENTS.md`, `AGENTS.md`, `README.md`, `server/src/test/smoke.ts`, `client/src/data/catalog.json`, `client/src/Tests/Catalog.test.ts`, `client/` SEO/OG metadata, and rebuilt **Faber Brain** (`graph/index.html`).

## 5.4.2 — 2026-12-30

- **Fixed `faber-browser` multi-line typing & pasting in rich editors (`contenteditable`):**
  - `type_text` (DOM fallback) and `paste_from_clipboard` now clear via `Selection` + `execCommand("delete")` (instead of wiping `textContent`), normalize line endings, dispatch a synthetic `ClipboardEvent("paste")` with `DataTransfer` for rich editors (Facebook/Lexical, X/Draft.js, LinkedIn, Gmail, ProseMirror, Slate, Quill, Notion), and fall back to line-by-line insertion with `insertParagraph` / `insertLineBreak` / `Enter` events so paragraph breaks and lists stay intact.
- **Added paragraph format verification:**
  - `type_text` and `paste_from_clipboard` return `valueAfter` (preserving `\n`), `expectedNewlines`, `actualNewlines`, `expectedLines`, `actualLines`, `formatPreserved`, a `formatWarning` when breaks are lost, and `verifyHint`.
  - Updated `browser_type` / `browser_paste` tool descriptions (`mcp/faber-browser/src/tools.ts`, `server/src/browserRelay.ts`) and `faber-browser` skill/rules docs to instruct the AI to verify paragraph formatting before posting or sending.
- **Auto-refresh stuck loading tabs:**
  - Added `waitForTabComplete()` and `ensureTabReady()` in `mcp/faber-browser/extension/background.js`; page-reading/interaction actions wait briefly when a tab is `loading` and refresh once (`chrome.tabs.reload`) if stuck, and `navigate`/`reload` wait for completion.
- Updated `README.md`, `mcp/faber-browser/README.md`, and `CHANGELOG.md`.

## 5.4.1 — 2026-12-28

- **Added Faber Brain (`graph/` → [`https://faber-brain.vercel.app`](https://faber-brain.vercel.app)):** Zero-dependency Python + Tailwind interactive knowledge graph covering all **1,111 `.md` files** inside `mcp/` and `skills/` (`1,817` links, `68,908` lines), centered on the `Faber MCP` hub node.
  - Deployed to Vercel (`faber-brain`, `graph/vercel.json`) with default **`Obsidian Web`** structure, **`Faber Ember`** color theme (`#f3f2ee` / `#ff7b00` / `#ff0000`), **`15%`** line opacity, **`97%` desktop / `71%` mobile** default zoom, **Custom…** color picker modal, **Settings** saved in `localStorage`, **Info (`i`)** modal, compact **kebab (`⋮`)** navbar, and **Full View**.
- **Web Client Homepage:** Added a flat **Open Faber Brain** button in the last section before the footer (not added to the navbar).
- Updated `README.md`, `AGENTS.md`, and `graph/README.md`.

## 5.4.0 — 2026-12-28

- **Added 10 real-world domain suites (`110` new skills → `50` MCP & suite packages · `255` total skills: `243` web / `12` local):** `faber-hardware`, `faber-agri`, `faber-pets`, `faber-auto`, `faber-food`, `faber-realty`, `faber-games`, `faber-parent`, `faber-nonprofit`, and `faber-music` (1 router + 10 specialist skills each, **214+ combined lines** per specialist skill, BOM-free YAML, interactive Ask-First Q&A Gate, non-slop fact-checked standards).
- **Updated `install.ps1` and `install.sh`:** Added all 17 suite packages (`faber-finance` through `faber-music`, items `34–50`) so local installs bundle all **50 packages** and **255 skills** identically to web.
- **Synced all AI agent metadata:** Updated `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `rules/AGENTS.md`, `AGENTS.md`, `README.md`, `server/src/tools.ts`, and `client/` SEO/OG metadata to **`v5.4.0`**, **50 packages**, **255 skills** (`243` web / `12` local), and **31 live `/mcp` hub tools**.
- **Faber Browser `v4.3.0`:** Removed built-in Faber AI & Air GPT chat, fixed lingering AI cursor (auto-hide after 3.2s idle), added Markdown-link URL unwrapping & universal `browser_open_site(host, path, protocol)`, added clean `browser_screenshot` with overlay auto-hide and optional download, added anonymous browser tracking + logos on `/health`, moved overview stats to top, reported live `hubToolsCount`, and added upfront allow-all + critical-task confirmation policy.

## 5.3.0 — 2026-12-28

- **Moved Rust relay to [`faber-browser-server/`](./faber-browser-server/README.md)** with clean **PascalCase modular architecture** (`Config/AppConfig.rs`, `Models/RelayModels.rs`, `State/RelayState.rs`, `Handlers/{Health,Status,Command,WebSocket}Handler.rs`, `Utils/TokenUtils.rs`).
- Updated root `.gitignore` (`target/`, `faber-browser-server/target/`), `server/.env.example` (`FABER_BROWSER_RELAY_URL`, `FABER_BROWSER_RELAY_KEY`), `client/.env.example` (switched `NEXT_PUBLIC_MCP_SERVER_URL` to `https://fabermcp.vercel.app`), `faber-browser-server/.env.example`, and all READMEs.
- Fixed Chrome debugger infobar viewport-shift click bug & added breathing edge glow (`faber-browser` v1.4.0).

## 5.2.0 — 2026-12-28

- **Added `faber-browser` dual-mode MCP server + custom Chromium MV3 extension (40 MCP & suite packages · 145 total skills: 133 web / 12 local)**
  - Custom unpacked Chromium extension (`mcp/faber-browser/extension/`) for Chrome, Edge, Brave, Arc, Opera & Vivaldi with Local Mode (`ws://127.0.0.1:43110/ws`) and Web Relay Mode (`wss://`), paired via `https://fabermcp.vercel.app/mcp` or `https://fabermcp.vercel.app/mcp/faber-browser`, pairing token, 1-click Pause toggle, editable domain blocklist, password-field protection, confirm-first JS eval, and live controlled-tab indicator.
  - Added in-memory, zero-storage `RemoteBrowserRelay` to `server/` (`/ws/browser` + `/mcp/faber-browser?token=<PAIRING_CODE>`) so Claude Web, ChatGPT Web, and Gemini Web can control paired browser sessions securely.

## 5.1.0 — 2026-12-28

- **Added `faber-studio` anti-slop generation suite (11 standalone skills → 39 MCP & suite packages · 144 total skills: 132 web / 12 local)**
  - Skills: `faber-studio` (router), `faber-img-prompt`, `faber-background`, `faber-wallpaper`, `faber-music-prompt`, `faber-sfx-prompt`, `faber-voice-script`, `faber-video-prompt`, `faber-3d-scene`, `faber-palette`, `faber-brand-kit`.
  - Strict anti-slop rules (banned cliché image/music words, concrete craft specs), honest direct-code vs external-generator capability boundaries, BOM-free YAML, embedded `references/rules.md`, interactive **STOP and wait** ask-first gates, and custom `#111113` SVG icons.
- Updated `client/` catalog, Connect suite card, Vitest tests, OG image, SEO metadata, `server/` hub metadata/smoke test, and all READMEs.

## 5.0.1 — 2026-12-28

- Synced all **60 enhanced skills** and shared rules (`references/rules.md`) across `faber-finance`, `faber-creator`, `faber-legal-plain`, `faber-health-info`, `faber-accessibility`, and `faber-translate` from `faber-skills-enhanced (1)` (BOM-free YAML verified).
- Refreshed `client/src/data/catalog.json` descriptions and `PROMPTS.md` examples for the 6 everyday/specialist suites.

## 5.0.0 — 2026-12-28

- **Added 6 new suites × 10 standalone skills = 60 new skills (38 MCP & suite packages · 133 total skills: 121 web / 12 local)**
  - **`faber-finance`** (10): budget, PH tax basics, expense cleanup, pricing, savings, debt payoff, lean business plan, cashflow, receipt cleanup, router.
  - **`faber-creator`** (10): scripts, captions, human-voice editing, hooks, thumbnail briefs, newsletters, blogs, repurposing, content calendar, router.
  - **`faber-legal-plain`** (10): leases, privacy checks, complaints, NDAs, refunds, plain Terms, employment rights, demand letters, incident reports, router *(not legal advice)*.
  - **`faber-health-info`** (10): lab/med explanations, meal plans, workouts, sleep, symptom prep, label reading, hydration, habits, first-aid info, router *(not medical advice)*.
  - **`faber-accessibility`** (10): a11y audit, contrast, keyboard nav, ARIA, screen reader, alt text, captions, forms, readable UI, router.
  - **`faber-translate`** (10): Taglish, Filipino, Bisaya, Ilocano, localize, proofread, tone shift, simplify, glossary, router.
- Every skill is BOM-free, includes embedded `references/rules.md`, an interactive **STOP and wait** ask-first block, fact-checking rules, disclaimers where appropriate, and custom `#111113` SVG icons.
- Updated `client/` catalog, Vitest tests, OG image, SEO metadata, `server/` smoke test, and all READMEs (`README.md`, `server/README.md`, `client/README.md`, `AGENTS.md`).

## 4.0.2 — 2026-12-28

- Added **`/faber-literal`** standalone skill (**73 total skills: 61 web-accessible / 12 local-only, 32 MCP servers**).
  - Works across all web, local, CLI, and MCP agents — forces direct, unvarnished, fact-checked responses with zero sugar-coating, zero flattery, and zero gatekeeping (strict, fair teacher tone).
- Updated `server/` smoke test, `client/` catalog, OG image, metadata, and local Zed/Antigravity skills.

## 4.0.1 — 2026-12-28

- Added **`/faber-learn`** to the bundled `faber-student` MCP & skills pack (now **9** student skills, **72 total skills** / **60 web-accessible** / **12 local-only** / **32 MCP servers**).
  - Interactive deep-learning tutor that fact-checks from verified internet sources first, gives clear tailored concrete examples plus real-life analogies, checks understanding step by step, and goes deeper into explanations and verified studies on request.
  - Strictly avoids invented facts and AI-generated imagery presented as factual evidence.
- Rebuilt `faber-student` skill zips and synced `server/` smoke test, `client/` catalog, docs, and local Zed/Antigravity skills.

## 4.0.0 — 2026-12-26

- **New MCP server & 13 standalone skills: `faber-work` (32 MCP servers, 71 skills total — 59 web / 12 local)**
  - **`faber-work`** (router), **`faber-gov`** (Philippine & general government office documents — memorandums, special/office orders, endorsement/transmittal letters, travel orders, accomplishment reports, meeting minutes, notices, resolutions, with `[TO BE ASSIGNED]` / `[NEEDS VERIFICATION]` placeholders), **`faber-resume`**, **`faber-email-work`**, **`faber-meeting`**, **`faber-report`**, **`faber-sop`**, **`faber-interview`**, **`faber-spreadsheet`**, **`faber-present`**, **`faber-contract`** (with clear "not legal advice" notice), **`faber-invoice`**, and **`faber-schedule`**.
  - Shared rules (`mcp/faber-work/shared/rules.md`) embedded into every standalone skill: facts & confidentiality, official templates first, human tone, interactive choices & prompted fields, and safe file handling.
  - Dual-mode MCP server (`--mode=stdio` local + `--mode=http` Streamable HTTP) with tools: `build_gov_document`, `format_meeting_minutes`, `generate_invoice_md`, `build_task_schedule`, `export_work_docx`, `export_work_pdf`, plus `list_skills` and `get_skill`.
  - Registered across `install.ps1`, `install.sh`, root `skills/`, remote gateway `server/` (**59 web-accessible skills**), `README.md`, `AGENTS.md`, `PROMPTS.md`, and `client/` web catalog (**https://fabermcp.vercel.app**).

## 3.9.1 — 2026-12-26

- Added **`/faber-explain`** to the bundled `faber-student` MCP & skills pack (now **8** student skills, **58 total skills** / **46 web-accessible** / **12 local-only** / **31 MCP servers**).
  - Step-by-step teacher-style explanations with real-life analogies, interactive check-for-understanding prompts, internet fact-checking, and honest uncertainty handling.
- Updated `faber-summarizer` description to explicitly cover stories alongside lessons, PDFs, papers, and transcripts.
- Rebuilt zips and synced `faber-student` router, `server/` smoke test, and `client/` catalog & Vitest tests.

## 3.9.0 — 2026-12-26

- **New MCP server & 6 standalone skills: `faber-teacher` (31 MCP servers, 57 skills total)**
  - **`faber-teacher`**, **`faber-lesson-plan`** (Local + Web, code examples + slide outline), **`faber-grade`**, **`faber-teacher-activity`** (optional Set A/B anti-cheat split — named to avoid colliding with `faber-student`'s `faber-activity`), **`faber-attendance`**, and **`faber-check`** (marks ambiguous items `needs_teacher_review` and asks the teacher).
  - Dual-mode MCP server (`--mode=stdio` local + `--mode=http` Streamable HTTP) with 11 tools including `calculate_grade`, `build_activity_sets`, `format_attendance`, `check_worksheet`, `generate_lesson_plan`, `generate_slide_outline`, `scan_teacher_files`, `export_lesson_docx`, and `export_lesson_pdf`.
  - Registered across `install.ps1`, `install.sh`, root `skills/`, remote gateway `server/` (**45 web-accessible skills**), `README.md`, and `client/` web catalog.

## 3.8.1 — 2026-12-26

- Added **`faber-summarizer`** to the bundled `faber-student` MCP & skills pack (now **7** student skills, **51 total skills** / **39 web-accessible** / **12 local-only** / **30 MCP servers**).
  - Updated `faber-student` router, `server/` smoke test, `client/` catalog & Vitest test, and rebuilt standalone zips.

## 3.8.0 — 2026-12-26

- **New MCP server & 6 standalone skills: `faber-student` (30 MCP servers, 50 skills total)**
  - **`faber-student`**, **`faber-capstone`**, **`faber-thesis`**, **`faber-research`** (DepEd Strengthened SHS SY 2026–2027 verified), **`faber-essay`**, and **`faber-activity`** — generated from one shared source (`mcp/faber-student/shared/`) so every skill also works completely standalone.
  - Dual-mode MCP server (`--mode=stdio` local + `--mode=http` Streamable HTTP) with 11 tools: `scan_project`, `read_file_chunk`, `scan_status`, `create_docs_structure`, `generate_prompt_md`, `check_consistency`, `verify_reference` (live Crossref check), `export_docx`, `export_pdf`, `list_skills`, `get_skill`.
  - Strict local safety: read-only on student source code, writes strictly inside `faber-docs/`, blocks `..`/symlink escapes, skips `.env*`/keys/secrets/binaries/deps.
  - Registered across `install.ps1`, `install.sh`, root `skills/`, remote gateway `server/` (**38 web-accessible skills**), `README.md`, and `client/` web catalog (**https://fabermcp.vercel.app**).

## 3.7.0 — 2026-12-25

- **New Remote HTTPS MCP Gateway (`server/`)** — Streamable HTTP (`/mcp`) exposing all **44 Faber skills** and **14 cloud-safe MCP tools** for **Claude Web**, **ChatGPT Web**, **Gemini Web**, Cursor, Windsurf, Devin, OpenCode, VS Code Copilot, Cline, Roo Code, Continue, Zed, n8n, Zapier, LangChain, CrewAI, and any Streamable HTTP MCP client.
  - Supports **both** free cloud hosting (**Render** via `server/Dockerfile` & `server/render.yaml`) and local HTTPS tunneling (**Cloudflare Tunnel** via `server/start-tunnel.ps1` / `server/start-tunnel.sh`).
  - Optional Bearer token auth (`FABER_SERVER_TOKEN`), CORS allowlist, per-IP rate limiting, `GET /health`, and `/.well-known/oauth-protected-resource` discovery stub.
  - Verified build, smoke test (`44 skills loaded`), and live `/health` check.

## 3.6.2 — 2026-12-25

- Updated `faber-mockup` (`SKILL.md`, `logo.svg`) and `faber-img-protect` (`SKILL.md`, `logo.svg`, `references/ImgProtect.js`) from `FaberNew` and synced to live Antigravity plugin.
- Updated `plugin.json` and `rules/AGENTS.md` to reflect all **29 MCP servers & 44 skills**.

## 3.6.1 — 2026-12-25

- **2 new skills (44 skills total, 29 MCP servers)**:
  - **`faber-mockup` (`/faber-mockup`)** — Matches free, watermark-free stock photos to profile name/gender and exact product categories with descriptive `alt` text.
  - **`faber-img-protect` (`/faber-img-protect`)** — Creates ONE centralized utility file (`imgProtect.ts` / `img-protect.js`) protecting all images from casual clicking, dragging, right-click saving, and mobile long-press saving (with `MutationObserver` for SPA/dynamic images).
- `e2bf137` — Updated `faber-assets` and `faber-motion` skills from `FaberMedia`.

## 3.6.0 — 2026-12-25

- **Upgraded `faber-assets` (`/faber-assets`, 5 tools)**: Added `assets_audit_brands` to detect known brands (Google, GitHub, Stripe, Apple, Microsoft, Supabase, Vercel, Netlify, Render, Docker, etc.) shown as fake single-letter badges (e.g., `G` for Google) or missing real official SVG logos.
- **New MCP server, plugin & skill: `faber-motion` (`/faber-motion`, 3 tools — 29 MCP servers, 42 skills total)**:
  - `motion_detect_stack` — recommends Framer Motion, GSAP, or Three.js for frameworks, or pure-JS adaptive motion for vanilla HTML/CSS/JS.
  - `motion_scan` — scans UI components for missing animations, transitions, interactivity, and `prefers-reduced-motion`.
  - `motion_generate_vanilla_js` (`confirm: true`) — generates zero-dependency `faber-motion.js` (scroll reveals, slide-up, scale, 3D tilt, magnetic buttons, reduced-motion safe).
- Updated `install.ps1`, `install.sh`, `README.md`, `plugin.json`, `AGENTS.md`, and `PROMPTS.md`.

## 3.5.1 — 2026-12-25

- `0ad958b` — Updated `faber-deploy/SKILL.md`, `faber-run-dev/SKILL.md`, and `rules/AGENTS.md` from `FaberRules` and synced to live Antigravity plugin.
- Updated `AGENTS.md` and `PROMPTS.md` to cover all **28 MCP servers** and **41 bundled skills** (synced `PROMPTS.md` to Antigravity plugin).

## 3.5.0 — 2026-12-25

- **2 new MCP servers, plugins & skills (28 MCP servers, 41 skills total)**:
  - **`faber-run-dev` (`/faber-run-dev`, 3 tools)**: `run_dev_detect`, `run_dev_generate_script` (`confirm: true`), `run_dev_list_scripts` — detects frontend & backend stacks and generates `run-dev.ps1` / `run-dev.sh` scripts.
  - **`faber-deploy` (`/faber-deploy`, 3 tools)**: `deploy_detect_stack`, `deploy_check_clis`, `deploy_generate_config` (`userConfirmed: true`) — asks the user first before configuring Free Deployment (Vercel CLI for web frameworks, Netlify CLI for static HTML/CSS/JS, Render CLI for servers — no Docker for JS frameworks, `Dockerfile` for non-JS/vanilla servers).
- Added Git branches `develop` and `staging` on `origin`.
- Updated `install.ps1`, `install.sh`, `README.md`, `plugin.json`, and `rules/AGENTS.md`.

## 3.4.1 — 2026-12-25

- **Installer & UX upgrades (`install.ps1`, `install.sh`)**:
  - `b94c2ba` — Option **`3) Update ALL currently installed MCP servers & skills`** now auto-detects and updates **all AI agents** that already have Faber MCP/skills installed (no extra prompt); added gray **`(Installed)` / `(Not Installed)`** agent labels and **`I)`** auto-select shortcut.
  - `43c69a3` — Added **`U)` Update ALL installed** option, **`-Servers installed` / `--servers installed`** flags, gray status labels (**`(Installed)`**, **`(Not Installed)`**, **`(Updated)`**, **`(Not Updated)`**), and `0) Exit` menus in `install.sh`.
  - `eabf54f` — Base64-encoded JSON payload for PowerShell 5.1 when invoking `node.exe` (fixes quote-stripping `SyntaxError` on OpenCode and JSON targets) and auto-pulled the managed `~/.faber-mcp` clone during Install.
  - `0a32ae0` — Updated Antigravity plugin files **in-place** so updates succeed while Antigravity is running.
  - `bb9d879` — Switched JSON config updates from PowerShell 5.1 `ConvertFrom-Json` to case-sensitive Node.js `JSON.parse()` (fixes `DuplicateKeysInJsonString` on `~/.claude.json`), fixed `a`/`A` server selection, added `0) Exit` to all menus, and bundled matching skills inside each MCP package.
  - `5c9569a` — Replaced UTF-8 em-dashes with ASCII `-` for Windows PowerShell 5.1 compatibility and switched builds to workspace-safe `bun run build` / `npm run build`.
- **Skills, Rules & Docs**:
  - `39f4bcf` — Synced 10 updated `SKILL.md` files from `FaberSkills (1)` (`faber-brevo`, `faber-clean-code`, `faber-cloudinary`, `faber-migrate`, `faber-mvc`, `faber-phase`, `faber-qa-database`, `faber-qa-design`, `faber-qa-server`, `faber-wind`) and expanded `rules/AGENTS.md` to cover all **26 MCP servers & 39 skills**.
  - `7e4a18a` — Wired all 13 bundled workflow/builder skills (`agent-optimizer`, `anti-slop`, `git-astra`, `cicd-master`, `seo-master`, and the 8 web builders) directly to their companion MCP server tools.
  - `6473554` — Expanded `rules/AGENTS.md` runtime rules and skill routing guide.
  - `43244e5` — Added logos for all 22 skills in `README.md`.

## 3.4.0 — 2026-12-25

- **3 new MCP servers, plugins & linked skills (26 MCP servers, 39 skills total)**:
  - **`faber-clean-code` (`/faber-clean-code`, 3 tools)**: `clean_scan_file`, `clean_format_file` (`confirm: true`), `clean_checklist` — low-token Prettier-style formatter (2-space indent, trailing spaces, blank lines, duplicate imports, optional safe comment stripping).
  - **`faber-brevo` (`/faber-brevo`, 4 tools)**: `brevo_check_config` (masked), `brevo_generate_template`, `brevo_qa_email_template`, `brevo_policy` — enforces Brevo for all project emails and audits HTML templates against AI slop & raw emojis.
  - **`faber-wind` (`/faber-wind`, 3 tools)**: `wind_detect_project`, `wind_generate_cdn_snippet` (`userConfirmed: true`, uses `https://cdn.tailwindcss.com` — never jsdelivr), `wind_analyze_css` (preserves complex animations & media queries).
- Updated `install.ps1`, `install.sh`, `README.md`, `plugin.json`, and `rules/AGENTS.md`.

## 3.3.0 — 2026-12-25

- **5 new MCP servers, plugins & skills (23 MCP servers, 36 skills total)**:
  - **`faber-qa-server` (`/faber-qa-server`, 2 tools)**: `qa_server_scan`, `qa_server_checklist` — fast fetch, blocking I/O, N+1 loops, empty catches, wildcard CORS, and **optional** OOP check (ask user first).
  - **`faber-qa-database` (`/faber-qa-database`, 2 tools)**: `qa_db_scan`, `qa_db_checklist` — SQL & NoSQL relations/FKs, RLS security (Supabase/Postgres), SQLi safety, indexes, migrations, and **optional** backup check (ask user first).
  - **`faber-migrate` (`/faber-migrate`, 5 tools)**: `migrate_detect_connections` (local/hosted, masked), `migrate_list`, `migrate_add`, `migrate_update` (`confirm: true`), `migrate_delete` (`confirm: true`).
  - **`faber-mvc` (`/faber-mvc`, 3 tools)**: `mvc_audit`, `mvc_plan_refactor`, `mvc_scaffold` (`confirm: true`) — PascalCase MVC structure.
  - **`faber-cloudinary` (`/faber-cloudinary`, 3 tools)**: `cloudinary_check_config`, `cloudinary_scan_local_images`, `cloudinary_upload_policy` — forces all image uploads to Cloudinary, asks user first for non-image assets.
- Fixed `faber-qa-database` RLS check to inspect both file path and SQL content.
- Updated `install.ps1`, `install.sh`, `README.md`, `plugin.json`, and `rules/AGENTS.md`.

## 3.2.0 — 2026-12-25

- **2 new MCP servers, plugins & skills (18 MCP servers, 31 skills total)**:
  - **`faber-qa-design` (`/faber-qa-design`, 3 tools)**: `qa_scan_design`, `qa_audit_file`, `qa_checklist` — strict UI/UX QA checks for margins/edges/corners, mobile & desktop responsiveness, fixed-width overflow, z-index/negative-margin overlap, non-emoji icons, informative placeholders, `"i"` help/tooltips, headings, dividers, loading/empty/error states, and animation glitches.
  - **`faber-phase` (`/faber-phase`, 4 tools)**: `phase_plan`, `phase_check_budget`, `phase_get_state`, `phase_advance` (`userConfirmed: true`) — token-aware phased planning with safety headroom, auto-splitting when usage is tight, `.faber-phase.json` state persistence, and mandatory stop-and-ask gates between phases.
- Added detailed `skills/faber-qa-design/SKILL.md` and `skills/faber-phase/SKILL.md` (mirrored in `mcp/<pkg>/skills/`).
- Updated `install.ps1`, `install.sh`, `README.md`, `plugin.json`, and `rules/AGENTS.md`.

## 3.1.0 — 2026-12-25

- **New MCP server & plugin: `faber-documentation` (16 MCP servers, 29 skills total)**:
  - `doc_scan_project` — compact, token-friendly scan of structure, `package.json`, scripts, icons, and existing docs.
  - `doc_create_plan` — creates `documentation_plan.md` for user approval before writing any docs.
  - `doc_apply_plan` — writes final anti-slop `README.md`/docs only when `approved: true` and **automatically deletes `documentation_plan.md`**.
  - `doc_delete_plan` — deletes `documentation_plan.md` cleanly if cancelled.
- Added detailed, token-optimized `skills/faber-documentation/SKILL.md` (mirrored in `mcp/faber-documentation/skills/`).
- Expanded `rules/AGENTS.md` to cover all 16 MCP servers, all 29 skills, token-optimization rules, and the plan-first documentation workflow.

## 3.0.0 — 2026-12-24

- **6 new MCP server plugins (15 MCP servers total, all built & smoke-tested)**:
  - `faber-ports` — `dev_ports_summary`, `port_check`, `port_owner`, `process_kill` (`confirm: true`)
  - `faber-docker` — `docker_detect`, `docker_ps`, `docker_images`, `docker_logs`, `docker_restart` (`confirm: true`), `docker_prune` (`confirm: true`)
  - `faber-mail` — `mail_detect_sink`, `mail_list_messages`, `mail_extract_otp_links`, `mail_webhook_save`, `mail_webhook_list`, `mail_webhook_clear` (`confirm: true`)
  - `faber-logs` — `logs_discover`, `logs_tail`, `logs_filter`, `logs_group_errors`, `logs_truncate` (`confirm: true`)
  - `faber-auth` — `jwt_decode`, `cookie_audit`, `cors_check`
  - `faber-assets` — `assets_scan`, `svg_minify`, `alt_text_audit`, `favicon_checklist`
- **`faber-seed` enhanced**: Added `seed_generate_logs` (JSONL/text logs) and `seed_generate_test_fixtures` (JSON/TS fixtures), both enforcing **ask-the-user-before-saving** (`saveToFile` + `confirmWrite: true`).
- **28 detailed, agent-readable skills**: Added full `SKILL.md` guides for all 6 new servers and updated `faber-seed/SKILL.md` (mirrored inside each `mcp/<pkg>/skills/`).
- Registered all 15 MCP servers in `install.ps1`, `install.sh`, `README.md`, and `plugin.json`.

## 2.3.0 — 2026-12-24

- **`faber-sql` v2.0.0 (47 tools)**: Added **PostgreSQL** (`pg`: `pg_connect`, `pg_list_databases`, `pg_list_tables`, `pg_describe_table`, `pg_query`), **SQLite** (Node 22 built-in `node:sqlite`: `sqlite_discover`, `sqlite_query`), and `detect_all_sql_engines` (MySQL/MariaDB/PostgreSQL/MSSQL/SQLite).
- **4 new organized MCP server plugins**:
  - `faber-optimizer` — `estimate_tokens`, `plan_phases`, `audit_context_budget`
  - `faber-anti-slop` — `scan_slop` (`TODO`/`FIXME`, `console.log`, empty catches, placeholders, `: any`, `@ts-ignore`, oversized files)
  - `faber-web` — `web_detect_stack`, `web_list_stacks`, `web_audit_hygiene`
  - `faber-utility` — `git_audit_repo`, `cicd_list_workflows`, `seo_audit_project`
- Registered all 9 MCP servers in `install.ps1`, `install.sh`, and `README.md`.

## 2.2.0 — 2026-12-24

- **`faber-nosql` v2.0.0 (45 tools)**:
  - Added the official `mongodb@8.0.0` driver (pure JS/TS, no external `mongosh` required).
  - Added **29 MongoDB Compass & `mongosh` tools**: `mongo_detect_tools`, `mongo_connect`, `mongo_server_status`, `mongo_list_databases`, `mongo_db_stats`, `mongo_drop_database`, `mongo_list_collections`, `mongo_create_collection`, `mongo_collection_stats`, `mongo_rename_collection`, `mongo_drop_collection`, `mongo_find`, `mongo_find_one`, `mongo_count`, `mongo_distinct`, `mongo_insert_one`, `mongo_insert_many`, `mongo_update_one`, `mongo_update_many`, `mongo_delete_one`, `mongo_delete_many`, `mongo_aggregate`, `mongo_infer_schema`, `mongo_list_indexes`, `mongo_create_index`, `mongo_drop_index`, `mongo_export_json`, `mongo_import_json`, and `mongo_run_command`.
  - Added `redis_info` and `redis_ttl` alongside `redis_command` and `redis_scan`.
  - All destructive/admin MongoDB and Redis operations require explicit `confirm: true`.

## 2.1.0 — 2026-12-24

- **Enhanced MCP skills**: Updated all 5 MCP server skills (`faber-sql`, `faber-nosql`, `faber-api`, `faber-env`, `faber-seed`) from `faber-skills-enhanced`.
- **17 new bundled agent skills**: Added `agent-optimizer`, `anti-slop`, `astro-web`, `cicd-master`, `code-basic`, `create-web`, `faber-graphics`, `faber-plan`, `faber-web`, `git-astra`, `machiato-web`, `masterize-command`, `nexus-web`, `secret-injector`, `seo-master`, `solace-web`, and `velled-web` under `skills/` (22 skills total).
- **All-in-one plugin & cross-agent skill sync**: Updated `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json`, `install.ps1`, and `install.sh` to bundle/sync all 22 skills for Antigravity (`~/.gemini/config/plugins/faber-mcp/skills/`), Claude Code (`~/.claude/skills/`), and Codex (`~/.agents/skills/`).
- **Full v1 servers implemented**: Built and smoke-tested `faber-env` (9 tools), `faber-api` (5 tools), `faber-nosql` (14 tools), and `faber-seed` (8 tools) alongside `faber-sql` (39 tools) — 75 MCP tools total.
- **Confirm-first risky tool guards**: Included destructive/risky operations (`env_read_raw`, `env_delete_key`, external API calls, Redis `KEYS`/`FLUSHDB`/`FLUSHALL`/`CONFIG`/`SHUTDOWN`, `kv_store_delete`, `kv_store_clear`, `doc_delete`, `doc_drop_collection`, `snapshot_restore`, `snapshot_delete`) gated behind explicit `confirm: true` / `confirmExternal: true` flags and updated `rules/AGENTS.md`.
- **Per-package plugin manifests**: Added `plugin.json`, `.claude-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and `gemini-extension.json` to each package inside `mcp/`.
- **Centralized selectable installer**: Moved `install.ps1`, `install.sh`, and `configs/` to repo root with multi-server & multi-agent selection.

## 2.0.0 — 2026-12-24

- Converted repository into the **Faber MCP** monorepo (`alter-syno/faber-mcp`).
- Moved repository metadata (`.github/`, `LICENSE`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`, `AGENTS.md`, `.gitignore`, `.gitattributes`, `.editorconfig`) to the repository root.
- Moved `faber-sql` into `mcp/faber-sql/` (expanding scope to local MySQL, MariaDB, PostgreSQL, and SQLite).
- Added package folders and cohesive brand logos for `faber-mcp`, `faber-nosql`, `faber-api`, `faber-env`, and `faber-seed`.

## 1.1.0 — 2026-12-24

- Added official MCP `serverInfo` metadata (`title`, `description`, `websiteUrl`, and `icons` with both offline `data:image/svg+xml;base64,...` and GitHub raw SVG URL) in `src/index.ts`, and synced server version to `1.1.0`.
- Fixed `devin` installer target in `install.ps1` and `install.sh` to also write `~/.codeium/windsurf/mcp_config.json` (used by Devin IDE / Cascade) alongside the Devin CLI config (`%APPDATA%/devin/mcp_config.json` on Windows, `~/.config/devin/mcp_config.json` on macOS/Linux).
- Added **all-in-one plugin support** so Faber SQL works both as a standalone MCP server and as a bundled plugin (MCP + skill + rules + metadata) across agents:
  - Antigravity plugin manifest (`plugin.json`) and `mcp_config.json`.
  - Claude Code plugin manifest (`.claude-plugin/plugin.json`) and `.mcp.json`.
  - Cursor plugin manifest (`.cursor-plugin/plugin.json`).
  - Gemini CLI extension manifest (`gemini-extension.json`).
  - Shared plugin skill (`skills/faber-sql/SKILL.md`) and rules (`rules/AGENTS.md`).
- Updated `install.ps1` (`-Plugin`) and `install.sh` (`--plugin`) to install or remove the Antigravity plugin bundle in `~/.gemini/config/plugins/faber-sql/` with the resolved `dist/index.js` path (and skip duplicating the `faber-sql` entry in `~/.gemini/config/mcp_config.json`).
- Bumped `package.json` version to `1.1.0` and documented plugin installation in `README.md`.

## 1.0.1 — 2026-12-24

- Fixed TypeScript build failure (`TS2345`) with `mysql2@3.27.0` by narrowing `escapeValue()` inputs in `src/sql-utils.ts` before calling `mysql.escape()` (handling `bigint` via `.toString()`, `number`/`string` directly, and falling back to `String(value)`).
- Updated `install.ps1` to check `$LASTEXITCODE` after dependency installation and `tsc` so build failures stop the installer instead of reporting success.

## 1.0.0 — 2026-12-24

- Initial public open-source release of **Faber SQL**.
- 39 MCP tools covering connection auto-detection, database management, schema/DDL, raw SQL & CRUD, SQL file management, and pure-JS import/export (`.sql`, `.csv`, `.json`).
- Auto-detection for XAMPP, Laragon (multi-version), WAMP, MAMP, Homebrew, and standalone MySQL/MariaDB.
- Universal installers (`install.ps1` and `install.sh`) supporting 14+ AI agents: Antigravity, Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI, Codex CLI, GitHub Copilot (VS Code), Cline, Roo Code, Devin, OpenCode, Continue, Zed, and custom configs.
