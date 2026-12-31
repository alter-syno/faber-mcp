<#
.SYNOPSIS
  Faber MCP - Centralized, selectable installer, updater, and uninstaller for Windows (PowerShell 5.1+ / 7+).
.DESCRIPTION
  Lets you choose which Faber MCP server(s) to install (faber-sql, faber-nosql, faber-api,
  faber-env, faber-seed, or all) and register them with Antigravity, Claude Code, Claude Desktop,
  Cursor, Windsurf, Gemini CLI, Codex CLI, GitHub Copilot (VS Code), Cline, Roo Code, Devin,
  OpenCode, Continue, Zed, or a custom config file.
.EXAMPLE
  .\install.ps1
.EXAMPLE
  .\install.ps1 -Action install -Servers faber-sql -Agent antigravity -Yes
.EXAMPLE
  .\install.ps1 -Action install -Servers faber-sql,faber-env -Agent cursor -DryRun
.EXAMPLE
  .\install.ps1 -Action uninstall -Servers faber-sql -Agent cursor
#>
[CmdletBinding()]
param(
    [ValidateSet('install', 'update', 'uninstall', 'fix', '')]
    [string]$Action = '',

    [string[]]$Servers = @(),

    [string[]]$Agent = @(),

    [string]$InstallDir = '',
    [string]$ConfigPath = '',
    [string]$DbHost = '127.0.0.1',
    [string]$DbPort = '3306',
    [string]$DbUser = 'root',
    [string]$DbPassword = '',
    [string]$Database = '',
    [switch]$Plugin,
    [switch]$DryRun,
    [switch]$Yes
)

$ErrorActionPreference = 'Stop'

$RepoSlug = if ($env:FABER_MCP_REPO) { $env:FABER_MCP_REPO } else { 'alter-syno/faber-mcp' }
$Branch   = if ($env:FABER_MCP_BRANCH) { $env:FABER_MCP_BRANCH } else { 'main' }

if (-not $InstallDir) {
    $scriptDir = if ($PSScriptRoot) { $PSScriptRoot } else { '' }
    if ($scriptDir -and (Test-Path (Join-Path $scriptDir 'mcp'))) {
        $InstallDir = $scriptDir
    } else {
        $InstallDir = Join-Path $HOME '.faber-mcp'
    }
}

$ServerCatalog = @(
    @{ Name = 'faber-sql';       Alias = 'sql';       Desc = 'Local SQL (MySQL, MariaDB, PostgreSQL & SQLite)' }
    @{ Name = 'faber-nosql';     Alias = 'nosql';     Desc = 'Local NoSQL (MongoDB Compass/Shell, Redis/Valkey, KV)' }
    @{ Name = 'faber-api';       Alias = 'api';       Desc = 'Local HTTP / REST / GraphQL endpoint tester' }
    @{ Name = 'faber-env';       Alias = 'env';       Desc = 'Safe local .env & secrets manager (masked reads)' }
    @{ Name = 'faber-seed';      Alias = 'seed';      Desc = 'DB, log & test-fixture seeder, snapshots & anonymizer' }
    @{ Name = 'faber-optimizer'; Alias = 'optimizer'; Desc = 'Agent token estimator, context audit & phase planner' }
    @{ Name = 'faber-anti-slop'; Alias = 'anti-slop'; Desc = 'Codebase scanner for AI slop, leftovers & placeholders' }
    @{ Name = 'faber-web';       Alias = 'web';       Desc = 'Unified web stack detector & hygiene auditor' }
    @{ Name = 'faber-utility';   Alias = 'utility';   Desc = 'Git readiness, CI/CD workflow & SEO auditing tools' }
    @{ Name = 'faber-ports';     Alias = 'ports';     Desc = 'Local ports, PIDs & dev-service inspector' }
    @{ Name = 'faber-docker';    Alias = 'docker';    Desc = 'Docker & Compose companion with capped logs' }
    @{ Name = 'faber-mail';      Alias = 'mail';      Desc = 'Local Mailpit/MailHog & webhook catcher' }
    @{ Name = 'faber-logs';      Alias = 'logs';      Desc = 'Local log viewer, filter & error grouper' }
    @{ Name = 'faber-auth';      Alias = 'auth';      Desc = 'JWT decoder, Set-Cookie audit & CORS checker' }
    @{ Name = 'faber-assets';        Alias = 'assets';        Desc = 'Real brand logos/icons, SVG minifier & alt-text audit' }
    @{ Name = 'faber-documentation'; Alias = 'documentation'; Desc = 'Plan-first README/docs writer with auto-delete plan' }
    @{ Name = 'faber-qa-design';     Alias = 'qa-design';     Desc = 'Strict UI/UX QA layout, responsiveness & polish auditor' }
    @{ Name = 'faber-phase';         Alias = 'phase';         Desc = 'Token-aware phased planner with stop-and-ask gates' }
    @{ Name = 'faber-qa-server';     Alias = 'qa-server';     Desc = 'Backend QA: fast fetch, traffic, security & optional OOP' }
    @{ Name = 'faber-qa-database';   Alias = 'qa-database';   Desc = 'DB QA: relations, FKs, RLS, indexes & optional backup' }
    @{ Name = 'faber-migrate';       Alias = 'migrate';       Desc = 'SQL & NoSQL migration manager (local/hosted detect)' }
    @{ Name = 'faber-mvc';           Alias = 'mvc';           Desc = 'PascalCase MVC auditor, planner & confirm-first scaffold' }
    @{ Name = 'faber-cloudinary';    Alias = 'cloudinary';    Desc = 'Cloudinary image-storage policy & local media scanner' }
    @{ Name = 'faber-clean-code';    Alias = 'clean-code';    Desc = 'Low-token clean-code scanner & Prettier-style formatter' }
    @{ Name = 'faber-brevo';         Alias = 'brevo';         Desc = 'Brevo email policy, anti-slop templates & Email QA' }
    @{ Name = 'faber-wind';          Alias = 'wind';          Desc = 'Tailwind CDN (tailwindcss.com) & CSS conversion helper' }
    @{ Name = 'faber-run-dev';       Alias = 'run-dev';       Desc = 'Stack detector & run-dev.ps1 / run-dev.sh generator' }
    @{ Name = 'faber-deploy';        Alias = 'deploy';        Desc = 'Ask-first Free Deploy (Vercel / Netlify / Render CLI)' }
    @{ Name = 'faber-motion';        Alias = 'motion';        Desc = 'Motion scanner: Framer/GSAP/Three.js or vanilla JS' }
    @{ Name = 'faber-student';       Alias = 'student';       Desc = 'Student toolkit: capstone, thesis, SHS research, essay & activity' }
    @{ Name = 'faber-teacher';       Alias = 'teacher';       Desc = 'Teacher toolkit: lesson plans, slides, grading, Set A/B, attendance & check' }
    @{ Name = 'faber-work';          Alias = 'work';          Desc = 'Work & government toolkit: memos, SOPs, resumes, meetings, reports & invoices' }
    @{ Name = 'faber-browser';       Alias = 'browser';       Desc = 'Browser controller MCP + MV3 extension (Chrome/Edge/Brave/Arc/Firefox notice)' }
    @{ Name = 'faber-finance';       Alias = 'finance';       Desc = 'Personal finance suite (10 skills): budget, pricing, cashflow, savings, debt & PH tax' }
    @{ Name = 'faber-creator';       Alias = 'creator';       Desc = 'Creator suite (10 skills): scripts, hooks, captions, thumbnails, blogs & calendars' }
    @{ Name = 'faber-legal-plain';   Alias = 'legal-plain';   Desc = 'Plain-English legal suite (10 skills): leases, NDAs, ToS, privacy & complaints' }
    @{ Name = 'faber-health-info';   Alias = 'health-info';   Desc = 'Health literacy suite (10 skills): meals, workouts, sleep, labels & symptom prep' }
    @{ Name = 'faber-accessibility'; Alias = 'accessibility'; Desc = 'Accessibility suite (10 skills): WCAG contrast, keyboard, ARIA, forms & captions' }
    @{ Name = 'faber-translate';     Alias = 'translate';     Desc = 'Translation suite (10 skills): EN/FIL/Taglish/Bisaya/Ilocano, proofread & tone' }
    @{ Name = 'faber-studio';        Alias = 'studio';        Desc = 'Studio suite (11 skills): anti-slop image/music/SFX/video/3D prompts & brand kits' }
    @{ Name = 'faber-hardware';      Alias = 'hardware';      Desc = 'Hardware suite (11 skills): PC build/diag, Arduino/ESP32, solar, UPS & 3D printing' }
    @{ Name = 'faber-agri';          Alias = 'agri';          Desc = 'Agriculture suite (11 skills): soil, hydro, IPM pests, drip, compost & farm yield' }
    @{ Name = 'faber-pets';          Alias = 'pets';          Desc = 'Pets suite (11 skills): vet prep, feeding, training, cats, aquariums & sitter sheets' }
    @{ Name = 'faber-auto';          Alias = 'auto';          Desc = 'Automotive suite (11 skills): car buying, OBD-II, tires, quotes, EVs & moto gear' }
    @{ Name = 'faber-food';          Alias = 'food';          Desc = 'Food suite (11 skills): scaling, swaps, food safety, baking, costing & catering' }
    @{ Name = 'faber-realty';        Alias = 'realty';        Desc = 'Property suite (11 skills): house walks, BOQ, paint/tile, yield, mortgages & HOA' }
    @{ Name = 'faber-games';         Alias = 'games';         Desc = 'Game dev suite (11 skills): GDD, balance math, Godot 4, Unity perf & Steam page' }
    @{ Name = 'faber-parent';        Alias = 'parent';        Desc = 'Parenting suite (11 skills): homework, screens, chores, safety, allowance & teens' }
    @{ Name = 'faber-nonprofit';     Alias = 'nonprofit';     Desc = 'Nonprofit suite (11 skills): grants, donors, volunteers, impact reports & budgets' }
    @{ Name = 'faber-music';         Alias = 'music';         Desc = 'Music suite (11 skills): chords, practice, mix checks, mastering, gigs & rollout' }
    @{ Name = 'faber-files';         Alias = 'files';         Desc = 'Files utility (6 skills): SHA-256 dedupe, batch rename, disk audit, folder clean & zip' }
    @{ Name = 'faber-convert';       Alias = 'convert';       Desc = 'Convert utility (6 skills): CSV/JSON/YAML/TOML, MD tables, regex, cron & IANA timezones' }
    @{ Name = 'faber-pdf';           Alias = 'pdf';           Desc = 'PDF utility (6 skills): extract text/tables, merge, split, AcroForms & compression' }
    @{ Name = 'faber-clip';          Alias = 'clip';          Desc = 'Clip utility (6 skills): snippets, text diff, paste clean, PII scrubber & quick notes' }
    @{ Name = 'faber-qr';            Alias = 'qr';            Desc = 'QR utility (6 skills): QR payloads, Wi-Fi QR, vCards, UTM builder & link checker' }
    @{ Name = 'faber-pkm';           Alias = 'pkm';           Desc = 'PKM suite (11 skills): atomic notes, vault MOCs, book notes, ADRs, OKRs & flashcards' }
    @{ Name = 'faber-focus';         Alias = 'focus';         Desc = 'Focus suite (11 skills): triage, time-block, sprints, inbox zero, scope cut & shutdown' }
    @{ Name = 'faber-automate';      Alias = 'automate';      Desc = 'Automate suite (11 skills): Zapier/Make, n8n, Sheets, webhooks, 3-2-1 backups & chains' }
    @{ Name = 'faber-shop';          Alias = 'shop';          Desc = 'Shop suite (11 skills): product compare, fake-spot, warranties, returns, bulk math & sizing' }
    @{ Name = 'faber-life-admin';    Alias = 'life-admin';    Desc = 'Life Admin suite (11 skills): ID renewals, bill calendars, doc vaults, bank/telco disputes' }
    @{ Name = 'faber-social';        Alias = 'social';        Desc = 'Social suite (11 skills): message tone, congrats, condolences, RSVPs, polite no & group plans' }
    @{ Name = 'faber-mind';          Alias = 'mind';          Desc = 'Mind suite (11 skills): brain dumps, worry sorting, burnout resets, detox & habit restarts' }
    @{ Name = 'faber-style';         Alias = 'style';         Desc = 'Style suite (11 skills): capsule wardrobes, dress codes, fabric/shoe care & carry-on packing' }
    @{ Name = 'faber-elder';         Alias = 'elder';         Desc = 'Elder Care suite (11 skills): med charts, fall audits, doctor prep, scam shield & handoffs' }
    @{ Name = 'faber-lang-learn';    Alias = 'lang-learn';    Desc = 'Language suite (11 skills): survival phrases, roleplay, plain grammar, shadowing & travel' }
    @{ Name = 'faber-hobby';         Alias = 'hobby';         Desc = 'Hobby suite (11 skills): book/movie/boardgame picks, DIY crafts, 30-day skills & clubs' }
    @{ Name = 'faber-product';       Alias = 'product';       Desc = 'Product suite (11 skills): PRDs, user stories, roadmaps, pricing, churn, onboarding & A/B' }
    @{ Name = 'faber-data';          Alias = 'data';          Desc = 'Data suite (11 skills): KPI dashboards, cohorts, funnels, cleaning, SQL & executive briefs' }
    @{ Name = 'faber-career';        Alias = 'career';        Desc = 'Career suite (11 skills): LinkedIn, portfolio, salary neg, promo packets, 30-60-90 & proposals' }
    @{ Name = 'faber-writing';       Alias = 'writing';       Desc = 'Writing suite (11 skills): tech/API docs, case studies, UX microcopy, FAQs & proofing' }
    @{ Name = 'faber-cyber';         Alias = 'cyber';         Desc = 'Cyber suite (11 skills): passkeys, phishing checks, 2FA, Wi-Fi hardening, breach & scam checks' }
    @{ Name = 'faber-home';          Alias = 'home';          Desc = 'Home suite (11 skills): AC sizing/care, plumbing, electric bills, mold, pest IPM & appliances' }
    @{ Name = 'faber-comm';          Alias = 'comm';          Desc = 'Comm suite (11 skills): hard talks, SBI feedback, conflict, boundaries, BATNA & 1:1s' }
    @{ Name = 'faber-devops';        Alias = 'devops';        Desc = 'DevOps suite (11 skills): Linux triage, Nginx, SSL/TLS, DNS, cloud bills, k8s, SSH & systemd' }
    @{ Name = 'faber-debunk';        Alias = 'debunk';        Desc = 'Debunk suite (11 skills): SIFT fact-checks, stat BS, clickbait, studies, quotes & rumor replies' }
    @{ Name = 'faber-think';         Alias = 'think';         Desc = 'Think suite (11 skills): Fermi math, Bayes, EV, game theory, 2nd-order, pre-mortems & TOC' }
    @{ Name = 'faber-story';         Alias = 'story';         Desc = 'Story suite (11 skills): world bibles, character arcs, plot holes, RPG NPCs & mystery clues' }
    @{ Name = 'faber-memory';        Alias = 'memory';        Desc = 'Memory suite (11 skills): elder interviews, family trees, photo archives, heirlooms & tributes' }
    @{ Name = 'faber-spaces';        Alias = 'spaces';        Desc = 'Spaces suite (11 skills): desk ergo, micro-apartments, acoustics, lighting, airflow & studios' }
    @{ Name = 'faber-civic';         Alias = 'civic';         Desc = 'Civic suite (11 skills): HOA/org bylaws, Robert Rules, petitions, FOI, fair elections & drills' }
    @{ Name = 'faber-vintage';       Alias = 'vintage';       Desc = 'Vintage suite (11 skills): thrifting, watches, vinyl, wood restore, 35mm film & card grading' }
    @{ Name = 'faber-sky';           Alias = 'sky';           Desc = 'Sky suite (11 skills): Bortle stargazing, telescopes, eclipses, clouds, tides, radar & AQI' }
    @{ Name = 'faber-craft-bar';     Alias = 'craft-bar';     Desc = 'Craft Bar suite (11 skills): espresso dial, V60, tea, mocktails, spices, whetstones & cast iron' }
    @{ Name = 'faber-green';         Alias = 'green';         Desc = 'Green suite (11 skills): repair-first, fire-safe e-waste, water/food cuts, mending & greenwash' }
    @{ Name = 'faber-travel';        Alias = 'travel';        Desc = 'Travel suite (11 skills): neighborhood itineraries, visa prep, 7kg packing, flights, transit & jet lag' }
    @{ Name = 'faber-wedding';       Alias = 'wedding';       Desc = 'Wedding suite (11 skills): hidden-fee budget, run sheets, vows, toasts, vendors, seating & honeymoon' }
    @{ Name = 'faber-beauty';        Alias = 'beauty';        Desc = 'Beauty suite (11 skills, non-medical): 3-step skin, active combos, humid SPF, hair, scalp & salon briefs' }
    @{ Name = 'faber-baby';          Alias = 'baby';          Desc = 'Baby suite (11 skills, non-medical): hospital bag, safe sleep, registry, feed logs, solids & stroller' }
    @{ Name = 'faber-host';          Alias = 'host';          Desc = 'Host suite (11 skills): make-ahead dinners, table flow, guest room, ice/drink math, allergies & cleanup' }
    @{ Name = 'faber-biz-local';     Alias = 'biz-local';     Desc = 'Local Biz suite (11 skills): shop launch, margin/break-even, FIFO stock, listings, cashbox & PH permits' }
    @{ Name = 'faber-speak';         Alias = 'speak';         Desc = 'Speak suite (11 skills): emcee scripts, 3-min talks, toasts, nerves calm, Q&A, eulogies & 30-sec intros' }
    @{ Name = 'faber-commute';       Alias = 'commute';       Desc = 'Commute suite (11 skills): routes, bag kit, road trips, fuel splits, flood safety, night rides & PIR claims' }
    @{ Name = 'faber-phone-help';    Alias = 'phone-help';    Desc = 'Phone Help suite (11 skills): storage, battery, phone transfer, lag, backups, spam, hotspot & lost phone' }
    @{ Name = 'faber-pc-help';       Alias = 'pc-help';       Desc = 'PC Help suite (11 skills): slow laptop, offline printer, Wi-Fi, downloads, updates, TV/Zoom & scam popups' }
    @{ Name = 'faber-office-easy';   Alias = 'office-easy';   Desc = 'Office Easy suite (11 skills): Docs/Word, Sheets/Excel, Drive share, Gmail, Slides, Forms, PDF sign & scan' }
    @{ Name = 'faber-ai-easy';       Alias = 'ai-easy';       Desc = 'AI Easy suite (11 skills): beginner prompts, privacy rules, fact-checking, photos, voice, study & work' }
    @{ Name = 'faber-online-life';   Alias = 'online-life';   Desc = 'Online Life suite (11 skills): e-wallets, safe cards, recovery, Smart TV, gov portals, social & deliveries' }
    @{ Name = 'faber-git';           Alias = 'git';           Desc = 'Local Git MCP: status, branch/stash inspector, diff stat, conflict & commit prep (local-only)' }
    @{ Name = 'faber-test';          Alias = 'test';          Desc = 'Local Test Runner MCP: auto-detect Vitest/Jest/Pytest/Go/Cargo/Playwright & test files (local-only)' }
    @{ Name = 'faber-deps';          Alias = 'deps';          Desc = 'Local Dependency Auditor MCP: manifests, lockfiles, CVEs & safe semver upgrades (local-only)' }
    @{ Name = 'faber-perf';          Alias = 'perf';          Desc = 'Local Benchmark & Profiler MCP: localhost HTTP p50/p95/p99 latency bench & profiling (local-only)' }
    @{ Name = 'faber-mock';          Alias = 'mock';          Desc = 'Local Mock API MCP: scan OpenAPI/JSON specs for offline mock routes & error testing (local-only)' }
    @{ Name = 'faber-media';         Alias = 'media';         Desc = 'Local Media Pipeline MCP: scan oversized images/videos & guide FFmpeg/Sharp optimization (local-only)' }
    @{ Name = 'faber-ssh';           Alias = 'ssh';           Desc = 'Local SSH Diagnostics MCP: safely list ~/.ssh/config hosts & read-only remote checks (local-only)' }
    @{ Name = 'faber-cron';          Alias = 'cron';          Desc = 'Local Scheduler MCP: detect project/OS cron, Task Scheduler, launchd & systemd timers (local-only)' }
    @{ Name = 'faber-ast';           Alias = 'ast';           Desc = 'Local Codebase AST MCP: scan TS/JS/Py/Go/Rust files for size hotspots & exports (local-only)' }
    @{ Name = 'faber-schema';        Alias = 'schema';        Desc = 'Local Schema Diff MCP: discover OpenAPI/GraphQL/Prisma/JSON schemas & catch breaks (local-only)' }
    @{ Name = 'faber-cert';          Alias = 'cert';          Desc = 'Local HTTPS/TLS Cert MCP: inspect peer cert expiry/SANs & guide mkcert dev certs (local-only)' }
    @{ Name = 'faber-bench-db';      Alias = 'bench-db';      Desc = 'Local SQL Query-Plan MCP: lint slow SQL anti-patterns & guide EXPLAIN ANALYZE (local-only)' }
    @{ Name = 'faber-i18n';          Alias = 'i18n';          Desc = 'Local i18n Key Auditor MCP: compare locale JSONs for missing/extra keys & variables (local-only)' }
    @{ Name = 'faber-backup';        Alias = 'backup';        Desc = 'Local Snapshot & Checksum MCP: SHA-256 project manifests & clean pre-refactor backups (local-only)' }
    @{ Name = 'faber-arch';          Alias = 'arch';          Desc = 'Arch suite (11 skills): system design, DB modeling, cache, queues, rate limits, outbox & ADRs' }
    @{ Name = 'faber-sec-dev';       Alias = 'sec-dev';       Desc = 'Sec Dev suite (11 skills): OWASP audit, STRIDE, Argon2id/AES-GCM, RBAC, CSP, SSRF & incidents' }
    @{ Name = 'faber-ai-eng';        Alias = 'ai-eng';        Desc = 'AI Eng suite (11 skills): RAG, LLM evals, fine-tuning, tool schemas, caching, guardrails & agents' }
    @{ Name = 'faber-mobile';        Alias = 'mobile';        Desc = 'Mobile suite (11 skills): RN perf, Flutter arch, App/Play Store, push, offline sync, deep links & IAP' }
    @{ Name = 'faber-qa-auto';       Alias = 'qa-auto';       Desc = 'QA Auto suite (11 skills): test plans, units, Playwright E2E, contracts, flaky fix, k6 & release gates' }
    @{ Name = 'faber-marketing';     Alias = 'marketing';     Desc = 'Marketing suite (11 skills): ICP, landing copy, ad angles, emails, launches, copy audits & positioning' }
    @{ Name = 'faber-photo';         Alias = 'photo';         Desc = 'Photo suite (11 skills): exposure, portrait light, product shoots, phone photo, grading, RAW & print' }
    @{ Name = 'faber-video';         Alias = 'video';         Desc = 'Video suite (11 skills): shot lists, edit pacing, B-roll, -14 LUFS audio, Shorts, YT retention & LUTs' }
    @{ Name = 'faber-fitness';       Alias = 'fitness';       Desc = 'Fitness suite (11 skills, non-medical): lifting, 5K run, mobility, warmups, home gym, protein & races' }
    @{ Name = 'faber-outdoor';       Alias = 'outdoor';       Desc = 'Outdoor suite (11 skills): hike plans, camp packing, Ten Essentials, offline maps, water & LNT' }
    @{ Name = 'faber-design-sys';    Alias = 'design-sys';    Desc = 'Design Sys suite (11 skills): tokens, type scale, grids, component APIs, dark mode, icons & motion' }
    @{ Name = 'faber-ecom';          Alias = 'ecom';          Desc = 'Ecom suite (11 skills): PDP conversion, cart recovery, SKUs, fulfillment, bundles, UGC & unit econ' }
    @{ Name = 'faber-sales';         Alias = 'sales';         Desc = 'Sales suite (11 skills): discovery, objections, demos, follow-ups, BANT, renewals, RFPs & win/loss' }
    @{ Name = 'faber-podcast';       Alias = 'podcast';       Desc = 'Podcast suite (11 skills): show concept, outlines, guest prep, -16 LUFS chain, clips, RSS & sponsors' }
    @{ Name = 'faber-events';        Alias = 'events';        Desc = 'Events suite (11 skills): briefs, run-of-show, blind CFP, venues, AV check, check-in & hackathons' }
    @{ Name = 'faber-teach-tech';    Alias = 'teach-tech';    Desc = 'Teach Tech suite (11 skills): curricula, code labs, rubrics, live demos, capstones & PR feedback' }
    @{ Name = 'faber-diy-wood';      Alias = 'diy-wood';      Desc = 'DIY Wood suite (11 skills): cut lists, joinery, species, finishes, saw safety, jigs & shelf sag' }
    @{ Name = 'faber-cycling';       Alias = 'cycling';       Desc = 'Cycling suite (11 skills): bike fit, chain lube, flats, brakes, indexing, touring & night lights' }
    @{ Name = 'faber-chess';         Alias = 'chess';         Desc = 'Chess suite (11 skills): game reviews, tactics, openings, endgames, blunder fix, clocks & OTB prep' }
    @{ Name = 'faber-baking';        Alias = 'baking';        Desc = 'Baking suite (11 skills): baker pct, starter, bulk ferm, crumb read, lamination, choux & tempering' }
    @{ Name = 'faber-sysinfo';       Alias = 'sysinfo';       Desc = 'Local SysInfo MCP: OS, CPU/RAM, installed dev runtimes & safe cache-bloat checks (local-only)' }
    @{ Name = 'faber-regex';         Alias = 'regex';         Desc = 'Local Regex Lab MCP: live file/sample regex testing, capture groups & ReDoS checks (local-only)' }
    @{ Name = 'faber-openapi';       Alias = 'openapi';       Desc = 'Local OpenAPI MCP: parse local OpenAPI specs into endpoint lists & typed fetch/curl (local-only)' }
    @{ Name = 'faber-fonts';         Alias = 'fonts';         Desc = 'Local Fonts Auditor MCP: scan local .woff2/.ttf/.otf weights & catch unsubsetted bloat (local-only)' }
    @{ Name = 'faber-scaffold';      Alias = 'scaffold';      Desc = 'Local Scaffold Auditor MCP: check missing README, LICENSE, .gitignore, .env.example & CI (local-only)' }
    @{ Name = 'faber-diff';          Alias = 'diff';          Desc = 'Local Config Diff MCP: structural JSON key diff with automatic secret masking (local-only)' }
    @{ Name = 'faber-cloud';         Alias = 'cloud';         Desc = 'Cloud suite (11 skills): IAM OIDC, VPC, S3/R2 security, CDN, serverless, Terraform, DR & FinOps' }
    @{ Name = 'faber-data-eng';      Alias = 'data-eng';      Desc = 'Data Eng suite (11 skills): idempotent ETL, dbt, CDC, Parquet, data quality, Airflow & backfills' }
    @{ Name = 'faber-rust-go';       Alias = 'rust-go';       Desc = 'Rust & Go suite (11 skills): borrow checker, Go concurrency, WASM, CLIs, gRPC, Tokio & tiny bins' }
    @{ Name = 'faber-ux-res';        Alias = 'ux-res';        Desc = 'UX Res suite (11 skills): Mom-Test interviews, 5-user usability, card sort, JTBD, heuristics & synth' }
    @{ Name = 'faber-freelance';     Alias = 'freelance';     Desc = 'Freelance suite (11 skills): retainers, change orders, true rates, SOWs, red flags, handoff & tax' }
    @{ Name = 'faber-3d-art';        Alias = '3d-art';        Desc = '3D Art suite (11 skills): quad topology, UVs, PBR textures, rigs, baking, LODs, AgX & glTF/FBX' }
    @{ Name = 'faber-swim-tri';      Alias = 'swim-tri';      Desc = 'Swim & Tri suite (11 skills, non-medical): freestyle, breathing, drills, open water, sprint tri & T1/T2' }
    @{ Name = 'faber-aquatic';       Alias = 'aquatic';       Desc = 'Aquatic suite (11 skills): aquascapes, CO2, algae fixes, fish compat, bio-filters, shrimp & ponds' }
    @{ Name = 'faber-plant-in';      Alias = 'plant-in';      Desc = 'Plant In suite (11 skills): light meter, overwatering, aroid soil, nodes, pests, orchids & pet-safe' }
    @{ Name = 'faber-board-rpg';     Alias = 'board-rpg';     Desc = 'Board & RPG suite (11 skills): prototypes, dice math, rulebooks, mini painting, Session 0 & pacing' }
    @{ Name = 'faber-print-shop';    Alias = 'print-shop';    Desc = 'Print Shop suite (11 skills): CMYK bleed/DPI, tarps, die-cut stickers, costing, GSM, biz cards & proofs' }
    @{ Name = 'faber-apparel';       Alias = 'apparel';       Desc = 'Apparel suite (11 skills): sublimation jerseys, DTF/screen/embroidery, size grading, press & placement' }
    @{ Name = 'faber-id-merch';      Alias = 'id-merch';      Desc = 'ID & Merch suite (11 skills): CR80 PVC IDs, ID laces/lanyards, 11oz/15oz mugs, tumblers, totes & swag' }
    @{ Name = 'faber-celebrate';     Alias = 'celebrate';     Desc = 'Celebrate suite (11 skills): invites, backdrops, party printables, certs, debuts, baptisms & fiestas' }
    @{ Name = 'faber-logo-seal';     Alias = 'logo-seal';     Desc = 'Logo & Seal suite (11 skills): barangay/LGU/school seals, formal crests, wordmarks, esports & flat SVGs' }
    @{ Name = 'faber-merch-design';  Alias = 'merch-design';  Desc = 'Merch Design suite (11 skills): flat jersey/shirt/tarp art, print fonts/colors, patterns & Canva export' }
    @{ Name = 'faber-souvenirs';     Alias = 'souvenirs';     Desc = 'Souvenirs suite (11 skills): wall/desk calendars, planners, fans, umbrellas, pins, plaques & inserts' }
    @{ Name = 'faber-id-photo';      Alias = 'id-photo';      Desc = 'ID Photo suite (11 skills): 2x2, 1x1, passport/visa, American coat/suit, blazer, colored shirt, Barong, toga & 4R sheets' }
    @{ Name = 'faber-headshot';      Alias = 'headshot';      Desc = 'Headshot suite (11 skills): LinkedIn/exec portraits, uniform IDs, hair/glasses cleanup, backdrops & phone prep' }
    @{ Name = 'faber-doc-digitize';  Alias = 'doc-digitize';  Desc = 'Doc Digitize suite (11 skills): paper scan flatten, transparent signature extraction, faithful retype, OCR, tables & forms' }
    @{ Name = 'faber-doc-tools';     Alias = 'doc-tools';     Desc = 'Doc Tools suite (11 skills): true PII redaction, watermarks, PDF compress, templates, mail-merge, Bates & PDF/A' }
)

$AllAgents = @(
    'antigravity', 'claude-code', 'claude-desktop', 'cursor', 'windsurf',
    'gemini', 'codex', 'copilot', 'cline', 'roo-code',
    'devin', 'opencode', 'continue', 'zed'
)

function Read-Choice {
    param([string]$Prompt, [string]$Default)
    if ($Yes) { return $Default }
    $ans = Read-Host $Prompt
    if ([string]::IsNullOrWhiteSpace($ans)) { return $Default }
    return $ans.Trim()
}

function ConvertTo-ForwardPath {
    param([string]$P)
    return ($P -replace '\\', '/')
}

function Get-ServerPackageDir {
    param([string]$ServerName)
    return (Join-Path (Join-Path $InstallDir 'mcp') $ServerName)
}

function Test-ServerReady {
    param([string]$ServerName)
    $pkgDir = Get-ServerPackageDir -ServerName $ServerName
    return (Test-Path (Join-Path $pkgDir 'package.json'))
}

function Resolve-ServerSelection {
    param([string]$Raw)
    $tokens = $Raw -split '[,\s]+' | Where-Object { $_ -ne '' }
    $resolved = @()
    foreach ($t in $tokens) {
        $low = $t.Trim().ToLower()
        if ($low -eq 'all' -or $low -eq 'a') {
            return @($ServerCatalog | ForEach-Object { $_.Name })
        }
        $idx = 0
        if ([int]::TryParse($low, [ref]$idx) -and $idx -ge 1 -and $idx -le $ServerCatalog.Count) {
            $name = $ServerCatalog[$idx - 1].Name
            if ($resolved -notcontains $name) { $resolved += $name }
            continue
        }
        $match = $ServerCatalog | Where-Object { $_.Name -eq $low -or $_.Alias -eq $low } | Select-Object -First 1
        if ($match) {
            if ($resolved -notcontains $match.Name) { $resolved += $match.Name }
        } else {
            Write-Warning "Unknown server '$t' - skipping."
        }
    }
    return $resolved
}

function Resolve-AgentSelection {
    param([string]$Raw)
    $tokens = $Raw -split '[,\s]+' | Where-Object { $_ -ne '' }
    $resolved = @()
    $map = @{
        '1' = 'antigravity'; '2' = 'claude-code'; '3' = 'claude-desktop'; '4' = 'cursor'
        '5' = 'windsurf'; '6' = 'gemini'; '7' = 'codex'; '8' = 'copilot'
        '9' = 'cline'; '10' = 'roo-code'; '11' = 'devin'; '12' = 'opencode'
        '13' = 'continue'; '14' = 'zed'; '15' = 'all'
    }
    foreach ($t in $tokens) {
        $low = $t.ToLower()
        if ($map.ContainsKey($low)) { $low = $map[$low] }
        if ($low -eq 'all') { return $AllAgents }
        if (($AllAgents -contains $low) -or ($low -eq 'custom')) {
            if ($resolved -notcontains $low) { $resolved += $low }
        } else {
            Write-Warning "Unknown agent '$t' - skipping."
        }
    }
    return $resolved
}

function Get-ServerEnvVars {
    param([string]$ServerName)
    if ($ServerName -eq 'faber-sql') {
        $vars = [ordered]@{
            FABER_SQL_HOST     = $DbHost
            FABER_SQL_PORT     = $DbPort
            FABER_SQL_USER     = $DbUser
            FABER_SQL_PASSWORD = $DbPassword
        }
        if ($Database) { $vars['FABER_SQL_DATABASE'] = $Database }
        return $vars
    }
    return [ordered]@{}
}

function Get-AgentConfigInfo {
    param([string]$Name)
    $appData = $env:APPDATA
    switch ($Name) {
        'antigravity'    { return @{ Path = (Join-Path $HOME '.gemini\config\mcp_config.json'); Format = 'mcpServers' } }
        'claude-code'    { return @{ Path = (Join-Path $HOME '.claude.json'); Format = 'mcpServers' } }
        'claude-desktop' { return @{ Path = (Join-Path $appData 'Claude\claude_desktop_config.json'); Format = 'mcpServers' } }
        'cursor'         { return @{ Path = (Join-Path $HOME '.cursor\mcp.json'); Format = 'mcpServers' } }
        'windsurf'       { return @{ Path = (Join-Path $HOME '.codeium\windsurf\mcp_config.json'); Format = 'mcpServers' } }
        'gemini'         { return @{ Path = (Join-Path $HOME '.gemini\settings.json'); Format = 'mcpServers' } }
        'codex'          { return @{ Path = (Join-Path $HOME '.codex\config.toml'); Format = 'toml' } }
        'copilot'        { return @{ Path = (Join-Path $appData 'Code\User\mcp.json'); Format = 'vscodeServers' } }
        'cline'          { return @{ Path = (Join-Path $appData 'Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json'); Format = 'cline' } }
        'roo-code'       { return @{ Path = (Join-Path $appData 'Code\User\globalStorage\rooveterinaryinc.roo-cline\settings\mcp_settings.json'); Format = 'cline' } }
        'devin'          { return @{ Path = (Join-Path $appData 'devin\mcp_config.json'); Format = 'mcpServers'; ExtraPaths = @((Join-Path $HOME '.codeium\windsurf\mcp_config.json')) } }
        'opencode'       { return @{ Path = (Join-Path $HOME '.config\opencode\opencode.json'); Format = 'opencode' } }
        'continue'       { return @{ Path = (Join-Path $HOME '.continue\config.json'); Format = 'continue' } }
        'zed'            { return @{ Path = (Join-Path $appData 'Zed\settings.json'); Format = 'zed' } }
        'custom'         { return @{ Path = $ConfigPath; Format = 'mcpServers' } }
    }
    throw "Unknown agent: $Name"
}

function Ensure-RepoSource {
    param([string]$TargetDir, [bool]$IsUpdate)
    if (Test-Path (Join-Path $TargetDir 'mcp')) {
        $isManagedClone = ($TargetDir -eq (Join-Path $HOME '.faber-mcp'))
        if (($IsUpdate -or $isManagedClone) -and (Test-Path (Join-Path $TargetDir '.git')) -and (Get-Command git -ErrorAction SilentlyContinue)) {
            Write-Host "  Updating repository in $TargetDir ..." -ForegroundColor Cyan
            if (-not $DryRun) {
                Push-Location $TargetDir
                try { git pull --ff-only } finally { Pop-Location }
            }
        }
        return
    }

    Write-Host "  Downloading Faber MCP to $TargetDir ..." -ForegroundColor Cyan
    if ($DryRun) { return }

    if (Get-Command git -ErrorAction SilentlyContinue) {
        git clone --depth 1 --branch $Branch "https://github.com/$RepoSlug.git" $TargetDir
    } else {
        $zipPath = Join-Path ([System.IO.Path]::GetTempPath()) "faber-mcp-$([guid]::NewGuid().ToString('N')).zip"
        $extractDir = Join-Path ([System.IO.Path]::GetTempPath()) "faber-mcp-$([guid]::NewGuid().ToString('N'))"
        $url = "https://github.com/$RepoSlug/archive/refs/heads/$Branch.zip"
        Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing
        Expand-Archive -Path $zipPath -DestinationPath $extractDir -Force
        $inner = Get-ChildItem $extractDir -Directory | Select-Object -First 1
        New-Item -ItemType Directory -Force -Path (Split-Path $TargetDir -Parent) | Out-Null
        Move-Item -Path $inner.FullName -Destination $TargetDir -Force
        Remove-Item $zipPath, $extractDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}

$script:SharedRunnerBuilt = $false

function Build-SharedSuiteRunner {
    if ($script:SharedRunnerBuilt) { return }
    $serverDir = Join-Path $InstallDir 'server'
    if (-not (Test-Path (Join-Path $serverDir 'package.json'))) { return }
    Write-Host "  [faber-shared-runner] Building shared local suite runner (once for all suite packs)..." -ForegroundColor Cyan
    if ($DryRun) { $script:SharedRunnerBuilt = $true; return }
    Push-Location $serverDir
    try {
        if (Get-Command bun -ErrorAction SilentlyContinue) {
            bun install
            if ($LASTEXITCODE -ne 0) { throw "[faber-shared-runner] Dependency installation failed." }
            bun run build
        } else {
            npm install
            if ($LASTEXITCODE -ne 0) { throw "[faber-shared-runner] Dependency installation failed." }
            npm run build
        }
        if ($LASTEXITCODE -ne 0) { throw "[faber-shared-runner] TypeScript build failed." }
        $script:SharedRunnerBuilt = $true
    } finally {
        Pop-Location
    }
}

function Build-Server {
    param([string]$ServerName)
    $pkgDir = Get-ServerPackageDir -ServerName $ServerName
    $pkgFile = Join-Path $pkgDir 'package.json'
    if (Test-Path $pkgFile) {
        $pkgMeta = Get-Content $pkgFile -Raw | ConvertFrom-Json
        if ($pkgMeta.faberSharedRunner -eq $true) {
            Build-SharedSuiteRunner
            if (-not $DryRun) {
                $distDir = Join-Path $pkgDir 'dist'
                New-Item -ItemType Directory -Force -Path $distDir | Out-Null
                $wrapper = "#!/usr/bin/env node`nimport { runLocalSuiteServer } from `"../../../server/dist/localSuite.js`";`nrunLocalSuiteServer(import.meta.url).catch((err) => { console.error(err); process.exit(1); });`n"
                [System.IO.File]::WriteAllText((Join-Path $distDir 'index.js'), $wrapper, (New-Object System.Text.UTF8Encoding($false)))
            }
            Write-Host "  [$ServerName] Ready (uses shared local MCP stdio runner)." -ForegroundColor Green
            return
        }
    }
    Write-Host "  [$ServerName] Installing dependencies and building..." -ForegroundColor Cyan
    if ($DryRun) { return }

    Push-Location $pkgDir
    try {
        if (Get-Command bun -ErrorAction SilentlyContinue) {
            bun install
            if ($LASTEXITCODE -ne 0) {
                throw "[$ServerName] Dependency installation failed (exit code $LASTEXITCODE)."
            }
            bun run build
        } else {
            npm install
            if ($LASTEXITCODE -ne 0) {
                throw "[$ServerName] Dependency installation failed (exit code $LASTEXITCODE)."
            }
            npm run build
        }
        if ($LASTEXITCODE -ne 0) {
            throw "[$ServerName] TypeScript build failed (exit code $LASTEXITCODE)."
        }
    } finally {
        Pop-Location
    }
}

function Ensure-OrderedHashtable {
    param($Obj)
    $ht = [ordered]@{}
    if ($null -eq $Obj) { return $ht }
    if ($Obj -is [System.Collections.IDictionary]) {
        foreach ($k in $Obj.Keys) { $ht[$k] = $Obj[$k] }
    } elseif ($Obj -is [pscustomobject]) {
        foreach ($p in $Obj.PSObject.Properties) { $ht[$p.Name] = $p.Value }
    }
    return $ht
}

function Test-IsExitChoice {
    param([string]$Val)
    return @('0', 'q', 'quit', 'exit') -contains ($Val.Trim().ToLower())
}

function Update-JsonConfig {
    param(
        [string]$FilePath,
        [string]$Format,
        [string[]]$ServerNames,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb [$($ServerNames -join ', ')] in $FilePath ($Format)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    # Pass payload as UTF-8 Base64 so PowerShell 5.1 never strips double quotes
    # from JSON command-line arguments when invoking node.exe.
    $payloadObj = [ordered]@{
        filePath    = $FilePath
        format      = $Format
        remove      = $Remove
        servers     = $ServerNames
        installDir  = $InstallDir
        sqlEnv      = (Get-ServerEnvVars 'faber-sql')
    }
    $payloadJson = $payloadObj | ConvertTo-Json -Depth 10 -Compress
    $payloadB64  = [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($payloadJson))
    $nodeScript = @'
const fs = require('fs');
const path = require('path');
const payload = JSON.parse(Buffer.from(process.argv[2], 'base64').toString('utf8'));
const { filePath, format, remove, servers, installDir, sqlEnv } = payload;

function parseJsonc(raw) {
  let text = raw.replace(/^\uFEFF/, '');
  let out = '';
  let inString = false;
  let escape = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inString) {
      out += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
    } else if (ch === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i++;
      if (i < text.length) out += '\n';
    } else if (ch === '/' && next === '*') {
      i += 2;
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++;
      i++;
    } else {
      out += ch;
    }
  }
  // Strip trailing commas outside strings
  let cleaned = '';
  inString = false;
  escape = false;
  for (let i = 0; i < out.length; i++) {
    const ch = out[i];
    if (inString) {
      cleaned += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      cleaned += ch;
    } else if (ch === ',') {
      let j = i + 1;
      while (j < out.length && /\s/.test(out[j])) j++;
      if (out[j] === '}' || out[j] === ']') continue;
      cleaned += ch;
    } else {
      cleaned += ch;
    }
  }
  const trimmed = cleaned.trim();
  return trimmed ? JSON.parse(trimmed) : {};
}

let data = {};
if (fs.existsSync(filePath)) {
  const raw = fs.readFileSync(filePath, 'utf8');
  if (raw.trim()) data = parseJsonc(raw);
}

const envFor = (s) => (s === 'faber-sql' ? sqlEnv : {});
const entryFor = (s) => path.join(installDir, 'mcp', s, 'dist', 'index.js').replace(/\\/g, '/');

if (format === 'mcpServers' || format === 'cline') {
  data.mcpServers = data.mcpServers || {};
  for (const s of servers) {
    if (remove) delete data.mcpServers[s];
    else {
      data.mcpServers[s] = format === 'cline'
        ? { command: 'node', args: [entryFor(s)], env: envFor(s), disabled: false, autoApprove: [] }
        : { command: 'node', args: [entryFor(s)], env: envFor(s) };
    }
  }
} else if (format === 'vscodeServers') {
  data.servers = data.servers || {};
  for (const s of servers) {
    if (remove) delete data.servers[s];
    else data.servers[s] = { type: 'stdio', command: 'node', args: [entryFor(s)], env: envFor(s) };
  }
} else if (format === 'opencode') {
  data.mcp = data.mcp || {};
  for (const s of servers) {
    if (remove) delete data.mcp[s];
    else data.mcp[s] = { type: 'local', command: ['node', entryFor(s)], enabled: true, timeout: 30000, environment: envFor(s) };
  }
} else if (format === 'zed') {
  data.context_servers = data.context_servers || {};
  for (const s of servers) {
    if (remove) delete data.context_servers[s];
    else data.context_servers[s] = { command: 'node', args: [entryFor(s)], env: envFor(s) };
  }
} else if (format === 'continue') {
  const list = Array.isArray(data.mcpServers) ? data.mcpServers.filter((x) => !servers.includes(x.name)) : [];
  if (!remove) {
    for (const s of servers) list.push({ name: s, command: 'node', args: [entryFor(s)], env: envFor(s) });
  }
  data.mcpServers = list;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
'@
    $tmpScript = Join-Path ([System.IO.Path]::GetTempPath()) ("faber-mcp-json-" + [guid]::NewGuid().ToString('N') + ".cjs")
    try {
        [System.IO.File]::WriteAllText($tmpScript, $nodeScript, (New-Object System.Text.UTF8Encoding($false)))
        node $tmpScript $payloadB64
        $nodeExit = $LASTEXITCODE
    } finally {
        if (Test-Path $tmpScript) {
            Remove-Item -Path $tmpScript -Force -ErrorAction SilentlyContinue
        }
    }
    if ($nodeExit -ne 0) {
        throw "Failed to update JSON config: $FilePath"
    }
    Write-Host "  Updated $FilePath" -ForegroundColor Green
}

function Update-TomlConfig {
    param(
        [string]$FilePath,
        [string[]]$ServerNames,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb [$($ServerNames -join ', ')] in $FilePath (toml)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    $content = if (Test-Path $FilePath) { Get-Content $FilePath -Raw -ErrorAction SilentlyContinue } else { '' }
    if ($null -eq $content) { $content = '' }

    foreach ($srv in $ServerNames) {
        $esc = [regex]::Escape($srv)
        $content = [regex]::Replace($content, "(?ms)\r?\n?\[mcp_servers\.$esc\].*?(?=\r?\n\[(?!mcp_servers\.$esc\.env)|\z)", '')
        $content = [regex]::Replace($content, "(?ms)\r?\n?\[mcp_servers\.$esc\.env\].*?(?=\r?\n\[|\z)", '')
    }

    if (-not $Remove) {
        $blocks = @()
        foreach ($srv in $ServerNames) {
            $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
            $envVars = Get-ServerEnvVars $srv
            $block = "[mcp_servers.$srv]`ncommand = `"node`"`nargs = [`"$entryForward`"]"
            if ($envVars.Count -gt 0) {
                $envLines = ($envVars.GetEnumerator() | ForEach-Object { "$($_.Key) = `"$($_.Value)`"" }) -join "`n"
                $block += "`n`n[mcp_servers.$srv.env]`n$envLines"
            }
            $blocks += $block
        }
        $content = $content.TrimEnd() + "`n" + ($blocks -join "`n`n") + "`n"
    }

    [System.IO.File]::WriteAllText($FilePath, $content.TrimStart(), (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Updated $FilePath" -ForegroundColor Green
}

function Update-AntigravityPlugin {
    param(
        [string[]]$ServerNames,
        [bool]$Remove
    )
    $pluginDir = Join-Path $HOME '.gemini\config\plugins\faber-mcp'
    $legacyDir = Join-Path $HOME '.gemini\config\plugins\faber-sql'
    if ($Remove) {
        if ($DryRun) {
            Write-Host "  [dry-run] Remove Antigravity plugin $pluginDir"
            return
        }
        foreach ($d in @($pluginDir, $legacyDir)) {
            if (Test-Path $d) {
                Remove-Item -Path $d -Recurse -Force
                Write-Host "  Removed Antigravity plugin $d" -ForegroundColor Green
            }
        }
        return
    }

    if ($DryRun) {
        Write-Host "  [dry-run] Install Antigravity plugin [$($ServerNames -join ', ')] to $pluginDir"
        return
    }

    if (Test-Path $legacyDir) {
        Remove-Item -Path $legacyDir -Recurse -Force -ErrorAction SilentlyContinue
    }
    New-Item -ItemType Directory -Force -Path $pluginDir | Out-Null

    foreach ($item in @('plugin.json', 'README.md', 'PROMPTS.md', 'skills', 'rules', 'icons')) {
        $src = Join-Path $InstallDir $item
        if (Test-Path $src) {
            $dst = Join-Path $pluginDir $item
            if (Test-Path $dst) { Remove-Item -Path $dst -Recurse -Force -ErrorAction SilentlyContinue }
            Copy-Item -Path $src -Destination $dst -Recurse -Force
        }
    }

    $mcpServers = [ordered]@{}
    foreach ($srv in $ServerNames) {
        $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
        $mcpServers[$srv] = [ordered]@{
            command = 'node'
            args    = @($entryForward)
            env     = (Get-ServerEnvVars $srv)
        }
    }
    $mcpJson = ([ordered]@{ mcpServers = $mcpServers }) | ConvertTo-Json -Depth 12
    [System.IO.File]::WriteAllText((Join-Path $pluginDir 'mcp_config.json'), $mcpJson + "`n", (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Installed Antigravity plugin (with all skills) to $pluginDir" -ForegroundColor Green
}

function Sync-AgentSkills {
    param([string[]]$AgentTargets, [bool]$Remove)
    $srcSkills = Join-Path $InstallDir 'skills'
    if (-not (Test-Path $srcSkills)) { return }
    $skillDirs = Get-ChildItem -Path $srcSkills -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'SKILL.md') }
    $destRoots = @()
    if ($AgentTargets -contains 'claude-code') { $destRoots += (Join-Path $HOME '.claude\skills') }
    if (($AgentTargets -contains 'codex') -or ($AgentTargets -contains 'zed')) {
        $destRoots += (Join-Path $HOME '.agents\skills')
    }
    $destRoots = $destRoots | Select-Object -Unique
    foreach ($root in $destRoots) {
        if ($DryRun) {
            $verb = if ($Remove) { 'Remove' } else { 'Copy' }
            Write-Host "  [dry-run] $verb $($skillDirs.Count) skill(s) in $root"
            continue
        }
        if (-not $Remove) { New-Item -ItemType Directory -Force -Path $root | Out-Null }
        foreach ($sd in $skillDirs) {
            $target = Join-Path $root $sd.Name
            if ($Remove) {
                if (Test-Path $target) { Remove-Item -Path $target -Recurse -Force }
            } else {
                if (Test-Path $target) { Remove-Item -Path $target -Recurse -Force }
                Copy-Item -Path $sd.FullName -Destination $target -Recurse -Force
            }
        }
        $verb = if ($Remove) { 'Removed' } else { 'Synced' }
        Write-Host "  $verb $($skillDirs.Count) skill(s) in $root" -ForegroundColor Green
    }
    if ($AgentTargets -contains 'zed') {
        $zedAgentsMd = Join-Path $env:APPDATA 'Zed\AGENTS.md'
        $srcRules = Join-Path $InstallDir 'rules\AGENTS.md'
        if ($Remove) {
            if (-not $DryRun -and (Test-Path $zedAgentsMd)) {
                Remove-Item -Path $zedAgentsMd -Force -ErrorAction SilentlyContinue
            }
        } elseif (Test-Path $srcRules) {
            if ($DryRun) {
                Write-Host "  [dry-run] Copy rules/AGENTS.md to $zedAgentsMd"
            } else {
                New-Item -ItemType Directory -Force -Path (Split-Path $zedAgentsMd -Parent) | Out-Null
                Copy-Item -Path $srcRules -Destination $zedAgentsMd -Force
                Write-Host "  Synced global instructions to $zedAgentsMd" -ForegroundColor Green
            }
        }
    }
}

function Invoke-FaberRamFix {
    Write-Host ""
    Write-Host "  Faber MCP - Fix High RAM / Antigravity Crash" -ForegroundColor Cyan
    Write-Host "  --------------------------------------------"
    Write-Host "  Running dozens of faber-* MCP servers spawns a separate Node.js process"
    Write-Host "  per server (~55 MB each, doubled when both Antigravity & Antigravity IDE run)."
    Write-Host "  All 1,218 Faber skills use 0 MB RAM (pure Markdown) and stay 100% intact." -ForegroundColor DarkGray
    Write-Host ""

    $pluginCfg = Join-Path $HOME '.gemini\config\plugins\faber-mcp\mcp_config.json'
    $agMainCfg = Join-Path $HOME '.gemini\config\mcp_config.json'
    $agIdeCfg  = Join-Path $HOME '.gemini\antigravity\mcp_config.json'
    $otherCfgs = @()
    foreach ($a in $AllAgents) {
        if ($a -eq 'antigravity') { continue }
        try {
            $info = Get-AgentConfigInfo -Name $a
            if ($info.Path -and $info.Format -ne 'toml' -and (Test-Path $info.Path)) { $otherCfgs += $info.Path }
            if ($info.ContainsKey('ExtraPaths') -and $info.ExtraPaths) {
                foreach ($ep in $info.ExtraPaths) { if (Test-Path $ep) { $otherCfgs += $ep } }
            }
        } catch {}
    }

    $scanPaths = @($pluginCfg, $agMainCfg, $agIdeCfg) + ($otherCfgs | Select-Object -Unique)
    $totalBefore = 0
    $perFileCounts = @()

    foreach ($fp in $scanPaths) {
        if (-not (Test-Path $fp)) { continue }
        try {
            $raw = Get-Content $fp -Raw -ErrorAction SilentlyContinue
            if ([string]::IsNullOrWhiteSpace($raw)) { continue }
            $doc = $raw | ConvertFrom-Json
            $cnt = 0
            foreach ($propName in @('mcpServers', 'servers', 'mcp')) {
                $bag = $doc.$propName
                if ($bag) {
                    foreach ($p in $bag.PSObject.Properties) {
                        if ($p.Name -like 'faber-*') { $cnt++ }
                    }
                }
            }
            if ($cnt -gt 0) {
                $totalBefore += $cnt
                $perFileCounts += [PSCustomObject]@{ Path = $fp; Count = $cnt }
            }
        } catch {}
    }

    $runningProcs = @()
    try {
        $runningProcs = @(Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" -ErrorAction SilentlyContinue | Where-Object {
            $_.CommandLine -and ($_.CommandLine -match 'faber-[a-z0-9-]+[/\\]dist[/\\]index\.js' -or $_.CommandLine -match 'localSuite\.js')
        })
    } catch {}

    if ($perFileCounts.Count -eq 0 -and $runningProcs.Count -eq 0) {
        Write-Host "  No excessive faber-* MCP server entries or running processes were detected." -ForegroundColor Green
        Write-Host "  (Your Antigravity & agent configs are already clean!)" -ForegroundColor DarkGray
        Write-Host ""
        return
    }

    Write-Host "  Detected faber-* MCP server registrations:" -ForegroundColor Yellow
    foreach ($item in $perFileCounts) {
        Write-Host ("    - {0} ({1} faber-* server(s), ~{2} MB RAM)" -f $item.Path, $item.Count, ($item.Count * 55))
    }
    if ($runningProcs.Count -gt 0) {
        Write-Host ("    - Live faber-* node.exe processes currently running: {0}" -f $runningProcs.Count) -ForegroundColor Yellow
    }

    $coreKeep = @('faber-sql', 'faber-nosql', 'faber-env', 'faber-api', 'faber-ports')
    $keepSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)

    if ($Yes) {
        foreach ($k in $coreKeep) { [void]$keepSet.Add($k) }
    } else {
        Write-Host ""
        Write-Host "  Choose how to fix your faber-* MCP servers:" -ForegroundColor Cyan
        Write-Host "    1) Keep Core Local Dev ONLY (5 servers: sql, nosql, env, api, ports · ~250 MB) [Recommended]"
        Write-Host "    2) Ultra-Light Skills-Only Mode (0 local faber-* MCP processes · 0 MB RAM; all 1,218 skills stay active)"
        Write-Host "    3) Custom - type the exact faber-* server name(s) to keep (e.g. faber-sql,faber-env)"
        Write-Host "    0) Cancel"
        $mode = Read-Choice "  Fix mode [1]" "1"
        if (Test-IsExitChoice $mode) { Write-Host "  Cancelled." -ForegroundColor Yellow; return }
        switch ($mode.Trim()) {
            '2' { }
            '3' {
                $rawKeep = Read-Choice "  Servers to keep (comma-separated, e.g. faber-sql,faber-env)" "faber-sql,faber-env"
                foreach ($k in (Resolve-ServerSelection -Raw $rawKeep)) { [void]$keepSet.Add($k) }
            }
            default {
                foreach ($k in $coreKeep) { [void]$keepSet.Add($k) }
            }
        }
    }

    $totalAfter = 0
    foreach ($item in $perFileCounts) {
        $fp = $item.Path
        $isDuplicateAgConfig = ($fp -eq $agMainCfg -or $fp -eq $agIdeCfg)
        if ($DryRun) {
            if ($isDuplicateAgConfig) {
                Write-Host "  [dry-run] Remove all duplicate faber-* entries from $fp"
            } else {
                $totalAfter += [Math]::Min($item.Count, $keepSet.Count)
                Write-Host "  [dry-run] Trim faber-* entries in $fp to [$((@($keepSet)) -join ', ')]"
            }
            continue
        }
        try {
            $raw = Get-Content $fp -Raw
            $doc = $raw | ConvertFrom-Json
            foreach ($propName in @('mcpServers', 'servers', 'mcp')) {
                $bag = $doc.$propName
                if (-not $bag) { continue }
                $toDrop = @()
                foreach ($p in $bag.PSObject.Properties) {
                    if ($p.Name -like 'faber-*') {
                        if ($isDuplicateAgConfig -or (-not $keepSet.Contains($p.Name))) {
                            $toDrop += $p.Name
                        } else {
                            $totalAfter++
                        }
                    }
                }
                foreach ($d in $toDrop) {
                    $bag.PSObject.Properties.Remove($d)
                }
            }
            $outJson = $doc | ConvertTo-Json -Depth 12
            [System.IO.File]::WriteAllText($fp, $outJson + "`n", (New-Object System.Text.UTF8Encoding($false)))
            if ($isDuplicateAgConfig) {
                Write-Host "  Cleaned duplicate faber-* entries from $fp" -ForegroundColor Green
            } else {
                Write-Host "  Trimmed $fp (kept $($keepSet.Count) core server(s))" -ForegroundColor Green
            }
        } catch {
            Write-Warning "  Could not update ${fp}: $($_.Exception.Message)"
        }
    }

    $stoppedCount = 0
    if ($runningProcs.Count -gt 0) {
        if ($DryRun) {
            Write-Host "  [dry-run] Stop $($runningProcs.Count) running faber-* node.exe process(es)"
        } else {
            foreach ($proc in $runningProcs) {
                try {
                    Stop-Process -Id $proc.ProcessId -Force -ErrorAction SilentlyContinue
                    $stoppedCount++
                } catch {}
            }
            if ($stoppedCount -gt 0) {
                Write-Host "  Stopped $stoppedCount stale faber-* node.exe process(es) to free RAM immediately." -ForegroundColor Green
            }
        }
    }

    $removedCount = [Math]::Max(0, $totalBefore - $totalAfter)
    $estSavedMb = $removedCount * 55
    Write-Host ""
    Write-Host "  Fix Complete!" -ForegroundColor Green
    Write-Host ("  - Registered faber-* MCP servers: {0} -> {1} (estimated ~{2} MB RAM freed per Antigravity window)" -f $totalBefore, $totalAfter, $estSavedMb)
    Write-Host "  - All 1,218 Faber skills & rules remain 100% intact (0 MB RAM)."
    Write-Host ""
    Write-Host "  Sorry for the inconvenience and crashes caused by loading too many faber-* MCP servers!" -ForegroundColor Yellow
    Write-Host "  Please restart Antigravity / Antigravity IDE so the clean, lightweight config takes effect." -ForegroundColor Cyan
    Write-Host ""
}

# --- 1. Action ---
if (-not $Action) {
    if ($Yes) {
        $Action = 'install'
    } else {
        Write-Host ""
        Write-Host "  Faber MCP - Centralized Local MCP Installer" -ForegroundColor Cyan
        Write-Host "  -------------------------------------------"
        Write-Host "  1) Install & register selected MCP server(s)"
        Write-Host "  2) Update repository & rebuild selected server(s)"
        Write-Host "  3) Update ALL currently installed MCP servers & skills"
        Write-Host "  4) Uninstall selected MCP server(s)"
        Write-Host "  5) Fix High RAM / Antigravity Crash (trim excessive faber-* MCP servers & duplicates)"
        Write-Host "  0) Exit"
        $c = Read-Choice "  Select action [1]" "1"
        if (Test-IsExitChoice $c) { Write-Host "  Cancelled." -ForegroundColor Yellow; exit 0 }
        switch ($c) {
            '2'         { $Action = 'update' }
            'update'    { $Action = 'update' }
            '3'         { $Action = 'update'; $Servers = @('installed'); $Agent = @('installed') }
            '4'         { $Action = 'uninstall' }
            'uninstall' { $Action = 'uninstall' }
            '5'         { $Action = 'fix' }
            'fix'       { $Action = 'fix' }
            default     { $Action = 'install' }
        }
    }
}

if ($Action -eq 'fix') {
    Invoke-FaberRamFix
    exit 0
}

$remove = ($Action -eq 'uninstall')

# --- 2. Source ---
if (-not $remove) {
    Ensure-RepoSource -TargetDir $InstallDir -IsUpdate ($Action -eq 'update')
}

function Get-InstalledFaberServers {
    $found = New-Object 'System.Collections.Generic.HashSet[string]'
    $agPluginCfg = Join-Path $HOME '.gemini\config\plugins\faber-mcp\mcp_config.json'
    $paths = @($agPluginCfg)
    foreach ($a in $AllAgents) {
        try {
            $info = Get-AgentConfigInfo -Name $a
            if ($info.Path) { $paths += $info.Path }
            if ($info.ContainsKey('ExtraPaths') -and $info.ExtraPaths) { $paths += $info.ExtraPaths }
        } catch {}
    }
    foreach ($fp in ($paths | Select-Object -Unique)) {
        if (-not (Test-Path $fp)) { continue }
        $raw = Get-Content $fp -Raw -ErrorAction SilentlyContinue
        if ([string]::IsNullOrWhiteSpace($raw)) { continue }
        foreach ($srv in $ServerCatalog) {
            if ($raw -match ('"' + [regex]::Escape($srv.Name) + '"') -or $raw -match ('\[mcp_servers\.' + [regex]::Escape($srv.Name) + '\]')) {
                [void]$found.Add($srv.Name)
            }
        }
    }
    return @($found)
}

# --- 3. Select Server(s) ---
$installedServers = @(Get-InstalledFaberServers)
if (-not $Servers -or $Servers.Count -eq 0) {
    if ($Yes) {
        $selectedServers = @($ServerCatalog | Where-Object { Test-ServerReady $_.Name } | ForEach-Object { $_.Name })
        if ($selectedServers.Count -eq 0) { $selectedServers = @('faber-sql') }
    } else {
        Write-Host ""
        Write-Host "  Select Faber MCP server(s) (comma-separated, e.g. 1,4 or all):" -ForegroundColor Cyan
        for ($i = 0; $i -lt $ServerCatalog.Count; $i++) {
            $srv = $ServerCatalog[$i]
            $isInstalled = $installedServers -contains $srv.Name
            $isBuilt = Test-Path (Join-Path (Get-ServerPackageDir $srv.Name) 'dist\index.js')
            if ($Action -eq 'update') {
                $statusLabel = if (-not $isInstalled) { '(Not Installed)' } elseif ($isBuilt) { '(Updated)' } else { '(Not Updated)' }
            } else {
                $statusLabel = if ($isInstalled) { '(Installed)' } else { '(Not Installed)' }
            }
            Write-Host ("   {0,2}) {1,-20}" -f ($i + 1), $srv.Name) -NoNewline
            Write-Host ("{0,-16}" -f $statusLabel) -ForegroundColor DarkGray -NoNewline
            Write-Host (" - {0}" -f $srv.Desc)
        }
        Write-Host "    A) All ready servers"
        if ($Action -eq 'update') {
            Write-Host "    U) Update ALL currently installed MCP servers & skills"
        }
        Write-Host "    0) Exit"
        $sc = Read-Choice "  Choice [1]" "1"
        if (Test-IsExitChoice $sc) { Write-Host "  Cancelled." -ForegroundColor Yellow; exit 0 }
        $scLow = $sc.Trim().ToLower()
        if ($scLow -eq 'a') {
            $selectedServers = @($ServerCatalog | Where-Object { Test-ServerReady $_.Name } | ForEach-Object { $_.Name })
        } elseif ($scLow -eq 'u' -or $scLow -eq 'installed') {
            $selectedServers = @($installedServers)
        } else {
            $selectedServers = @(Resolve-ServerSelection -Raw $sc)
        }
    }
} else {
    $joined = ($Servers -join ',').Trim().ToLower()
    if ($joined -eq 'installed' -or $joined -eq 'u') {
        $selectedServers = @($installedServers)
    } else {
        $selectedServers = @(Resolve-ServerSelection -Raw ($Servers -join ','))
    }
}

if ($selectedServers.Count -eq 0) {
    throw "No valid MCP servers selected."
}

# Filter unbuilt/planned servers during install/update
if (-not $remove) {
    $readyServers = @()
    foreach ($srv in $selectedServers) {
        if (Test-ServerReady $srv) {
            $readyServers += $srv
        } else {
            Write-Warning "Skipping '$srv' (scaffolded/planned - no package.json yet)."
        }
    }
    if ($readyServers.Count -eq 0) {
        Write-Host ""
        Write-Host "  None of the selected servers are implemented yet." -ForegroundColor Yellow
        exit 0
    }
    $selectedServers = $readyServers
}

function Get-InstalledFaberAgents {
    $found = @()
    foreach ($a in $AllAgents) {
        $hasIt = $false
        if ($a -eq 'antigravity') {
            $agPluginCfg = Join-Path $HOME '.gemini\config\plugins\faber-mcp\mcp_config.json'
            if (Test-Path $agPluginCfg) { $hasIt = $true }
        }
        if ($a -eq 'claude-code' -and (Test-Path (Join-Path $HOME '.claude\skills'))) {
            if (Get-ChildItem (Join-Path $HOME '.claude\skills') -Directory -Filter 'faber-*' -ErrorAction SilentlyContinue) { $hasIt = $true }
        }
        if ($a -eq 'codex' -and (Test-Path (Join-Path $HOME '.agents\skills'))) {
            if (Get-ChildItem (Join-Path $HOME '.agents\skills') -Directory -Filter 'faber-*' -ErrorAction SilentlyContinue) { $hasIt = $true }
        }
        if (-not $hasIt) {
            try {
                $info = Get-AgentConfigInfo -Name $a
                $paths = @()
                if ($info.Path) { $paths += $info.Path }
                if ($info.ContainsKey('ExtraPaths') -and $info.ExtraPaths) { $paths += $info.ExtraPaths }
                foreach ($fp in $paths) {
                    if (-not (Test-Path $fp)) { continue }
                    $raw = Get-Content $fp -Raw -ErrorAction SilentlyContinue
                    if ($raw -and ($raw -match '"faber-[a-z0-9-]+"' -or $raw -match '\[mcp_servers\.faber-')) {
                        $hasIt = $true; break
                    }
                }
            } catch {}
        }
        if ($hasIt) { $found += $a }
    }
    return @($found)
}

# --- 4. Select Agent(s) ---
$installedAgents = @(Get-InstalledFaberAgents)
if (-not $Agent -or $Agent.Count -eq 0) {
    if ($ConfigPath) {
        $targets = @('custom')
    } elseif ($Yes) {
        $targets = @('antigravity')
    } else {
        Write-Host ""
        Write-Host "  Select target AI agent(s) (comma-separated, e.g. 1,4 or I/15):" -ForegroundColor Cyan
        for ($i = 0; $i -lt $AllAgents.Count; $i++) {
            $agName = $AllAgents[$i]
            $agLabel = if ($installedAgents -contains $agName) { '(Installed)' } else { '(Not Installed)' }
            Write-Host ("   {0,2}) {1,-16}" -f ($i + 1), $agName) -NoNewline
            Write-Host ("{0}" -f $agLabel) -ForegroundColor DarkGray
        }
        Write-Host "   15) All agents"
        Write-Host "    I) Auto-update ALL agents that already have Faber MCP/skills installed"
        Write-Host "    0) Exit"
        $ac = Read-Choice "  Choice [1]" "1"
        if (Test-IsExitChoice $ac) { Write-Host "  Cancelled." -ForegroundColor Yellow; exit 0 }
        $acLow = $ac.Trim().ToLower()
        if ($acLow -eq 'i' -or $acLow -eq 'installed') {
            $targets = @($installedAgents)
        } else {
            $targets = @(Resolve-AgentSelection -Raw $ac)
        }
    }
} else {
    $agJoined = ($Agent -join ',').Trim().ToLower()
    if ($agJoined -eq 'i' -or $agJoined -eq 'installed') {
        $targets = @($installedAgents)
    } else {
        $targets = @(Resolve-AgentSelection -Raw ($Agent -join ','))
    }
}

if ($targets.Count -eq 0) {
    throw "No valid AI agents selected (or no existing Faber MCP/skills installations found)."
}
Write-Host "  Target AI agent(s): $($targets -join ', ')" -ForegroundColor Cyan

# --- 5. Build selected servers ---
if (-not $remove) {
    foreach ($srv in $selectedServers) {
        Build-Server -ServerName $srv
    }
}

# --- 6. Register with selected agents ---
if ($Plugin -or ($targets -contains 'antigravity')) {
    Update-AntigravityPlugin -ServerNames $selectedServers -Remove $remove
}

Sync-AgentSkills -AgentTargets $targets -Remove $remove

foreach ($target in $targets) {
    if ($target -eq 'antigravity') {
        $info = Get-AgentConfigInfo -Name 'antigravity'
        if (Test-Path $info.Path) {
            Update-JsonConfig -FilePath $info.Path -Format $info.Format -ServerNames $selectedServers -Remove $true
        }
        continue
    }
    $info = Get-AgentConfigInfo -Name $target
    if (-not $info.Path) {
        Write-Warning "Skipping $target (no config path specified)."
        continue
    }
    $pathsToUpdate = @($info.Path)
    if ($info.ContainsKey('ExtraPaths') -and $info.ExtraPaths) {
        $pathsToUpdate += $info.ExtraPaths
    }
    foreach ($cfgFile in $pathsToUpdate) {
        if ($info.Format -eq 'toml') {
            Update-TomlConfig -FilePath $cfgFile -ServerNames $selectedServers -Remove $remove
        } else {
            Update-JsonConfig -FilePath $cfgFile -Format $info.Format -ServerNames $selectedServers -Remove $remove
        }
    }
}

Write-Host ""
if ($remove) {
    Write-Host "  Removed [$($selectedServers -join ', ')] from selected agent config(s)." -ForegroundColor Green
} else {
    Write-Host "  Installed [$($selectedServers -join ', ')]! Restart your AI agent to load the tools." -ForegroundColor Green
}

# --- 7. Install / Update Faber Browser Extension automatically when selected ---
function Get-DetectedBrowsers {
    $candidates = @(
        @{ Name = 'Google Chrome';   ExtUrl = 'chrome://extensions';  Paths = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") }
        @{ Name = 'Brave';           ExtUrl = 'brave://extensions';   Paths = @("$env:ProgramFiles\BraveSoftware\Brave-Browser\Application\brave.exe", "$env:LOCALAPPDATA\BraveSoftware\Brave-Browser\Application\brave.exe") }
        @{ Name = 'Microsoft Edge';  ExtUrl = 'edge://extensions';    Paths = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") }
        @{ Name = 'Vivaldi';         ExtUrl = 'vivaldi://extensions'; Paths = @("$env:LOCALAPPDATA\Vivaldi\Application\vivaldi.exe", "$env:ProgramFiles\Vivaldi\Application\vivaldi.exe") }
        @{ Name = 'Opera';           ExtUrl = 'opera://extensions';   Paths = @("$env:LOCALAPPDATA\Programs\Opera\opera.exe", "$env:LOCALAPPDATA\Programs\Opera GX\opera.exe") }
        @{ Name = 'Firefox';         ExtUrl = 'about:debugging#/runtime/this-firefox'; Paths = @("$env:ProgramFiles\Mozilla Firefox\firefox.exe", "${env:ProgramFiles(x86)}\Mozilla Firefox\firefox.exe") }
    )
    $found = @()
    foreach ($b in $candidates) {
        $exe = $b.Paths | Where-Object { Test-Path $_ } | Select-Object -First 1
        if ($exe) {
            $found += @{ Name = $b.Name; ExtUrl = $b.ExtUrl; Exe = $exe }
        }
    }
    return @($found)
}

function Install-FaberBrowserExtension {
    param([switch]$IsUpdate)
    $srcExt = Join-Path (Get-ServerPackageDir 'faber-browser') 'extension'
    if (-not (Test-Path $srcExt)) {
        Write-Warning "Faber Browser extension folder not found at $srcExt"
        return
    }
    $destExt = Join-Path $InstallDir 'extensions\faber-browser'
    $hadExisting = Test-Path (Join-Path $destExt 'manifest.json')
    New-Item -ItemType Directory -Force -Path $destExt | Out-Null
    Copy-Item -Path (Join-Path $srcExt '*') -Destination $destExt -Recurse -Force

    $manifest = Get-Content (Join-Path $destExt 'manifest.json') -Raw | ConvertFrom-Json
    $ver = $manifest.version
    $verb = if ($IsUpdate -or $hadExisting) { 'Updated' } else { 'Installed' }
    Write-Host ""
    Write-Host "  [Faber Browser Extension] $verb v$ver -> $destExt" -ForegroundColor Cyan

    $browsers = @(Get-DetectedBrowsers)
    if ($browsers.Count -eq 0) {
        Write-Host "  Load unpacked folder in your Chromium browser: $destExt" -ForegroundColor Gray
        return
    }

    if (-not $Yes) {
        Write-Host "  Select browser(s) to open extensions page for load/reload (comma-separated, or 0 to skip):" -ForegroundColor Cyan
        for ($i = 0; $i -lt $browsers.Count; $i++) {
            $note = if ($browsers[$i].Name -eq 'Firefox') { '(temporary add-on via manifest.json)' } else { '(Developer mode -> Load unpacked / Reload)' }
            Write-Host ("   {0}) {1,-16} {2}" -f ($i + 1), $browsers[$i].Name, $note)
        }
        Write-Host "   A) Open ALL detected browsers"
        Write-Host "   0) Skip opening browser"
        $bc = Read-Choice "  Browser choice [1]" "1"
        if ($bc.Trim() -eq '0') { return }
        $chosen = @()
        if ($bc.Trim().ToLower() -eq 'a') {
            $chosen = $browsers
        } else {
            foreach ($tok in ($bc -split ',')) {
                $idx = 0
                if ([int]::TryParse($tok.Trim(), [ref]$idx) -and $idx -ge 1 -and $idx -le $browsers.Count) {
                    $chosen += $browsers[$idx - 1]
                }
            }
        }
    } else {
        $chosen = @($browsers[0])
    }

    foreach ($b in $chosen) {
        if ($b.Name -eq 'Firefox') {
            Write-Host "  Opening Firefox -> Load Temporary Add-on -> select $destExt\manifest.json" -ForegroundColor Yellow
        } else {
            Write-Host "  Opening $($b.Name) -> enable Developer mode -> Load unpacked / Reload: $destExt" -ForegroundColor Green
        }
        Start-Process -FilePath $b.Exe -ArgumentList $b.ExtUrl -ErrorAction SilentlyContinue
    }
    Start-Process -FilePath 'explorer.exe' -ArgumentList $destExt -ErrorAction SilentlyContinue
}

if (-not $remove -and ($selectedServers -contains 'faber-browser')) {
    Install-FaberBrowserExtension -IsUpdate:($Action -eq 'update')
}
Write-Host ""
