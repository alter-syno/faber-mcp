#!/usr/bin/env bash
set -euo pipefail

REPO_SLUG="${FABER_MCP_REPO:-alter-syno/faber-mcp}"
BRANCH="${FABER_MCP_BRANCH:-main}"
ACTION=""
SERVERS=""
AGENT=""
INSTALL_DIR=""
CONFIG_PATH=""
DB_HOST="127.0.0.1"
DB_PORT="3306"
DB_USER="root"
DB_PASSWORD=""
DATABASE=""
INSTALL_PLUGIN=false
DRY_RUN=false
YES=false

ALL_SERVERS=(faber-sql faber-nosql faber-api faber-env faber-seed faber-optimizer faber-anti-slop faber-web faber-utility faber-ports faber-docker faber-mail faber-logs faber-auth faber-assets faber-documentation faber-qa-design faber-phase faber-qa-server faber-qa-database faber-migrate faber-mvc faber-cloudinary faber-clean-code faber-brevo faber-wind faber-run-dev faber-deploy faber-motion faber-student faber-teacher faber-work faber-browser faber-finance faber-creator faber-legal-plain faber-health-info faber-accessibility faber-translate faber-studio faber-hardware faber-agri faber-pets faber-auto faber-food faber-realty faber-games faber-parent faber-nonprofit faber-music faber-files faber-convert faber-pdf faber-clip faber-qr faber-pkm faber-focus faber-automate faber-shop faber-life-admin faber-social faber-mind faber-style faber-elder faber-lang-learn faber-hobby faber-product faber-data faber-career faber-writing faber-cyber faber-home faber-comm faber-devops faber-debunk faber-think faber-story faber-memory faber-spaces faber-civic faber-vintage faber-sky faber-craft-bar faber-green faber-travel faber-wedding faber-beauty faber-baby faber-host faber-biz-local faber-speak faber-commute faber-phone-help faber-pc-help faber-office-easy faber-ai-easy faber-online-life faber-git faber-test faber-deps faber-perf faber-mock faber-media faber-ssh faber-cron faber-ast faber-schema faber-cert faber-bench-db faber-i18n faber-backup faber-arch faber-sec-dev faber-ai-eng faber-mobile faber-qa-auto faber-marketing faber-photo faber-video faber-fitness faber-outdoor faber-design-sys faber-ecom faber-sales faber-podcast faber-events faber-teach-tech faber-diy-wood faber-cycling faber-chess faber-baking faber-sysinfo faber-regex faber-openapi faber-fonts faber-scaffold faber-diff faber-cloud faber-data-eng faber-rust-go faber-ux-res faber-freelance faber-3d-art faber-swim-tri faber-aquatic faber-plant-in faber-board-rpg faber-print-shop faber-apparel faber-id-merch faber-celebrate faber-logo-seal faber-merch-design faber-souvenirs faber-id-photo faber-headshot faber-doc-digitize faber-doc-tools)
ALL_AGENTS=(
  antigravity claude-code claude-desktop cursor windsurf
  gemini codex copilot cline roo-code
  devin opencode continue zed
)

usage() {
  cat <<'EOF'
Faber MCP — Centralized, Selectable Installer (macOS / Linux)

Usage:
  ./install.sh [options]
  curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash -s -- [options]

Options:
  --install              Install & register selected server(s) (default)
  --update               Update repo & rebuild selected server(s)
  --uninstall            Remove selected server(s) from agent config(s)
  --fix                  Fix High RAM / Antigravity crash (trim excessive faber-* MCP servers)
  --servers <list>       Comma-separated servers: faber-sql, faber-nosql,
                         faber-api, faber-env, faber-seed, or all
                         (short aliases: sql, nosql, api, env, seed)
  --agent <list>         Comma-separated agent(s): antigravity, claude-code,
                         claude-desktop, cursor, windsurf, gemini, codex,
                         copilot, cline, roo-code, devin, opencode, continue,
                         zed, custom, all
  --dir <path>           Install directory (default: script dir or ~/.faber-mcp)
  --config <path>        Custom MCP config path (implies --agent custom)
  --host <host>          faber-sql host (default: 127.0.0.1)
  --port <port>          faber-sql port (default: 3306)
  --user <user>          faber-sql user (default: root)
  --password <pass>      faber-sql password (default: empty)
  --database <db>        Optional default database for faber-sql
  --plugin               Install/remove as Antigravity all-in-one plugin
                         (~/.gemini/config/plugins/faber-mcp)
  --dry-run              Preview changes without writing files
  -y, --yes              Skip interactive prompts
  -h, --help             Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --install)   ACTION="install"; shift ;;
    --update)    ACTION="update"; shift ;;
    --uninstall) ACTION="uninstall"; shift ;;
    --fix)       ACTION="fix"; shift ;;
    --servers)   SERVERS="${2:-}"; shift 2 ;;
    --agent)     AGENT="${2:-}"; shift 2 ;;
    --dir)       INSTALL_DIR="${2:-}"; shift 2 ;;
    --config)    CONFIG_PATH="${2:-}"; AGENT="custom"; shift 2 ;;
    --host)      DB_HOST="${2:-127.0.0.1}"; shift 2 ;;
    --port)      DB_PORT="${2:-3306}"; shift 2 ;;
    --user)      DB_USER="${2:-root}"; shift 2 ;;
    --password)  DB_PASSWORD="${2:-}"; shift 2 ;;
    --database)  DATABASE="${2:-}"; shift 2 ;;
    --plugin)    INSTALL_PLUGIN=true; shift ;;
    --dry-run)   DRY_RUN=true; shift ;;
    -y|--yes)    YES=true; shift ;;
    -h|--help)   usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage; exit 1 ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" 2>/dev/null && pwd || true)"
if [[ -z "$INSTALL_DIR" ]]; then
  if [[ -n "$SCRIPT_DIR" && -d "$SCRIPT_DIR/mcp" ]]; then
    INSTALL_DIR="$SCRIPT_DIR"
  else
    INSTALL_DIR="$HOME/.faber-mcp"
  fi
fi

prompt_read() {
  local msg="$1"
  local def="${2:-}"
  local reply=""
  if [[ "$YES" == true ]]; then
    echo "$def"
    return
  fi
  if [[ -t 0 ]]; then
    read -r -p "$msg" reply
  elif [[ -r /dev/tty ]]; then
    read -r -p "$msg" reply </dev/tty
  else
    reply="$def"
  fi
  echo "${reply:-$def}"
}

server_ready() {
  [[ -f "$INSTALL_DIR/mcp/$1/package.json" ]]
}

server_desc() {
  case "$1" in
    faber-sql)       echo "Local SQL (MySQL, MariaDB, PostgreSQL & SQLite)" ;;
    faber-nosql)     echo "Local NoSQL (MongoDB Compass/Shell, Redis/Valkey, KV)" ;;
    faber-api)       echo "Local HTTP / REST / GraphQL endpoint tester" ;;
    faber-env)       echo "Safe local .env & secrets manager (masked reads)" ;;
    faber-seed)      echo "DB, log & test-fixture seeder, snapshots & anonymizer" ;;
    faber-optimizer) echo "Agent token estimator, context audit & phase planner" ;;
    faber-anti-slop) echo "Codebase scanner for AI slop, leftovers & placeholders" ;;
    faber-web)       echo "Unified web stack detector & hygiene auditor" ;;
    faber-utility)   echo "Git readiness, CI/CD workflow & SEO auditing tools" ;;
    faber-ports)     echo "Local ports, PIDs & dev-service inspector" ;;
    faber-docker)    echo "Docker & Compose companion with capped logs" ;;
    faber-mail)      echo "Local Mailpit/MailHog & webhook catcher" ;;
    faber-logs)      echo "Local log viewer, filter & error grouper" ;;
    faber-auth)      echo "JWT decoder, Set-Cookie audit & CORS checker" ;;
    faber-assets)        echo "Media/SVG scanner, minifier & alt-text auditor" ;;
    faber-documentation) echo "Plan-first README/docs writer with auto-delete plan" ;;
    faber-qa-design)     echo "Strict UI/UX QA layout, responsiveness & polish auditor" ;;
    faber-phase)         echo "Token-aware phased planner with stop-and-ask gates" ;;
    faber-qa-server)     echo "Backend QA: fast fetch, traffic, security & optional OOP" ;;
    faber-qa-database)   echo "DB QA: relations, FKs, RLS, indexes & optional backup" ;;
    faber-migrate)       echo "SQL & NoSQL migration manager (local/hosted detect)" ;;
    faber-mvc)           echo "PascalCase MVC auditor, planner & confirm-first scaffold" ;;
    faber-cloudinary)    echo "Cloudinary image-storage policy & local media scanner" ;;
    faber-clean-code)    echo "Low-token clean-code scanner & Prettier-style formatter" ;;
    faber-brevo)         echo "Brevo email policy, anti-slop templates & Email QA" ;;
    faber-wind)          echo "Tailwind CDN (tailwindcss.com) & CSS conversion helper" ;;
    faber-run-dev)       echo "Stack detector & run-dev.ps1 / run-dev.sh generator" ;;
    faber-deploy)        echo "Ask-first Free Deploy (Vercel / Netlify / Render CLI)" ;;
    faber-motion)        echo "Motion scanner: Framer/GSAP/Three.js or vanilla JS" ;;
    faber-student)       echo "Student toolkit: capstone, thesis, SHS research, essay & activity" ;;
    faber-teacher)       echo "Teacher toolkit: lesson plans, slides, grading, Set A/B, attendance & check" ;;
    faber-work)          echo "Work & government toolkit: memos, SOPs, resumes, meetings, reports & invoices" ;;
    faber-browser)       echo "Browser controller MCP + MV3 extension (Chrome/Edge/Brave/Arc/Firefox notice)" ;;
    faber-finance)       echo "Personal finance suite (10 skills): budget, pricing, cashflow, savings, debt & PH tax" ;;
    faber-creator)       echo "Creator suite (10 skills): scripts, hooks, captions, thumbnails, blogs & calendars" ;;
    faber-legal-plain)   echo "Plain-English legal suite (10 skills): leases, NDAs, ToS, privacy & complaints" ;;
    faber-health-info)   echo "Health literacy suite (10 skills): meals, workouts, sleep, labels & symptom prep" ;;
    faber-accessibility) echo "Accessibility suite (10 skills): WCAG contrast, keyboard, ARIA, forms & captions" ;;
    faber-translate)     echo "Translation suite (10 skills): EN/FIL/Taglish/Bisaya/Ilocano, proofread & tone" ;;
    faber-studio)        echo "Studio suite (11 skills): anti-slop image/music/SFX/video/3D prompts & brand kits" ;;
    faber-hardware)      echo "Hardware suite (11 skills): PC build/diag, Arduino/ESP32, solar, UPS & 3D printing" ;;
    faber-agri)          echo "Agriculture suite (11 skills): soil, hydro, IPM pests, drip, compost & farm yield" ;;
    faber-pets)          echo "Pets suite (11 skills): vet prep, feeding, training, cats, aquariums & sitter sheets" ;;
    faber-auto)          echo "Automotive suite (11 skills): car buying, OBD-II, tires, quotes, EVs & moto gear" ;;
    faber-food)          echo "Food suite (11 skills): scaling, swaps, food safety, baking, costing & catering" ;;
    faber-realty)        echo "Property suite (11 skills): house walks, BOQ, paint/tile, yield, mortgages & HOA" ;;
    faber-games)         echo "Game dev suite (11 skills): GDD, balance math, Godot 4, Unity perf & Steam page" ;;
    faber-parent)        echo "Parenting suite (11 skills): homework, screens, chores, safety, allowance & teens" ;;
    faber-nonprofit)     echo "Nonprofit suite (11 skills): grants, donors, volunteers, impact reports & budgets" ;;
    faber-music)         echo "Music suite (11 skills): chords, practice, mix checks, mastering, gigs & rollout" ;;
    faber-files)         echo "Files utility (6 skills): SHA-256 dedupe, batch rename, disk audit, folder clean & zip" ;;
    faber-convert)       echo "Convert utility (6 skills): CSV/JSON/YAML/TOML, MD tables, regex, cron & IANA timezones" ;;
    faber-pdf)           echo "PDF utility (6 skills): extract text/tables, merge, split, AcroForms & compression" ;;
    faber-clip)          echo "Clip utility (6 skills): snippets, text diff, paste clean, PII scrubber & quick notes" ;;
    faber-qr)            echo "QR utility (6 skills): QR payloads, Wi-Fi QR, vCards, UTM builder & link checker" ;;
    faber-pkm)           echo "PKM suite (11 skills): atomic notes, vault MOCs, book notes, ADRs, OKRs & flashcards" ;;
    faber-focus)         echo "Focus suite (11 skills): triage, time-block, sprints, inbox zero, scope cut & shutdown" ;;
    faber-automate)      echo "Automate suite (11 skills): Zapier/Make, n8n, Sheets, webhooks, 3-2-1 backups & chains" ;;
    faber-shop)          echo "Shop suite (11 skills): product compare, fake-spot, warranties, returns, bulk math & sizing" ;;
    faber-life-admin)    echo "Life Admin suite (11 skills): ID renewals, bill calendars, doc vaults, bank/telco disputes" ;;
    faber-social)        echo "Social suite (11 skills): message tone, congrats, condolences, RSVPs, polite no & group plans" ;;
    faber-mind)          echo "Mind suite (11 skills): brain dumps, worry sorting, burnout resets, detox & habit restarts" ;;
    faber-style)         echo "Style suite (11 skills): capsule wardrobes, dress codes, fabric/shoe care & carry-on packing" ;;
    faber-elder)         echo "Elder Care suite (11 skills): med charts, fall audits, doctor prep, scam shield & handoffs" ;;
    faber-lang-learn)    echo "Language suite (11 skills): survival phrases, roleplay, plain grammar, shadowing & travel" ;;
    faber-hobby)         echo "Hobby suite (11 skills): book/movie/boardgame picks, DIY crafts, 30-day skills & clubs" ;;
    faber-product)       echo "Product suite (11 skills): PRDs, user stories, roadmaps, pricing, churn, onboarding & A/B" ;;
    faber-data)          echo "Data suite (11 skills): KPI dashboards, cohorts, funnels, cleaning, SQL & executive briefs" ;;
    faber-career)        echo "Career suite (11 skills): LinkedIn, portfolio, salary neg, promo packets, 30-60-90 & proposals" ;;
    faber-writing)       echo "Writing suite (11 skills): tech/API docs, case studies, UX microcopy, FAQs & proofing" ;;
    faber-cyber)         echo "Cyber suite (11 skills): passkeys, phishing checks, 2FA, Wi-Fi hardening, breach & scam checks" ;;
    faber-home)          echo "Home suite (11 skills): AC sizing/care, plumbing, electric bills, mold, pest IPM & appliances" ;;
    faber-comm)          echo "Comm suite (11 skills): hard talks, SBI feedback, conflict, boundaries, BATNA & 1:1s" ;;
    faber-devops)        echo "DevOps suite (11 skills): Linux triage, Nginx, SSL/TLS, DNS, cloud bills, k8s, SSH & systemd" ;;
    faber-debunk)        echo "Debunk suite (11 skills): SIFT fact-checks, stat BS, clickbait, studies, quotes & rumor replies" ;;
    faber-think)         echo "Think suite (11 skills): Fermi math, Bayes, EV, game theory, 2nd-order, pre-mortems & TOC" ;;
    faber-story)         echo "Story suite (11 skills): world bibles, character arcs, plot holes, RPG NPCs & mystery clues" ;;
    faber-memory)        echo "Memory suite (11 skills): elder interviews, family trees, photo archives, heirlooms & tributes" ;;
    faber-spaces)        echo "Spaces suite (11 skills): desk ergo, micro-apartments, acoustics, lighting, airflow & studios" ;;
    faber-civic)         echo "Civic suite (11 skills): HOA/org bylaws, Robert Rules, petitions, FOI, fair elections & drills" ;;
    faber-vintage)       echo "Vintage suite (11 skills): thrifting, watches, vinyl, wood restore, 35mm film & card grading" ;;
    faber-sky)           echo "Sky suite (11 skills): Bortle stargazing, telescopes, eclipses, clouds, tides, radar & AQI" ;;
    faber-craft-bar)     echo "Craft Bar suite (11 skills): espresso dial, V60, tea, mocktails, spices, whetstones & cast iron" ;;
    faber-green)         echo "Green suite (11 skills): repair-first, fire-safe e-waste, water/food cuts, mending & greenwash" ;;
    faber-travel)        echo "Travel suite (11 skills): neighborhood itineraries, visa prep, 7kg packing, flights, transit & jet lag" ;;
    faber-wedding)       echo "Wedding suite (11 skills): hidden-fee budget, run sheets, vows, toasts, vendors, seating & honeymoon" ;;
    faber-beauty)        echo "Beauty suite (11 skills, non-medical): 3-step skin, active combos, humid SPF, hair, scalp & salon briefs" ;;
    faber-baby)          echo "Baby suite (11 skills, non-medical): hospital bag, safe sleep, registry, feed logs, solids & stroller" ;;
    faber-host)          echo "Host suite (11 skills): make-ahead dinners, table flow, guest room, ice/drink math, allergies & cleanup" ;;
    faber-biz-local)     echo "Local Biz suite (11 skills): shop launch, margin/break-even, FIFO stock, listings, cashbox & PH permits" ;;
    faber-speak)         echo "Speak suite (11 skills): emcee scripts, 3-min talks, toasts, nerves calm, Q&A, eulogies & 30-sec intros" ;;
    faber-commute)       echo "Commute suite (11 skills): routes, bag kit, road trips, fuel splits, flood safety, night rides & PIR claims" ;;
    faber-phone-help)    echo "Phone Help suite (11 skills): storage, battery, phone transfer, lag, backups, spam, hotspot & lost phone" ;;
    faber-pc-help)       echo "PC Help suite (11 skills): slow laptop, offline printer, Wi-Fi, downloads, updates, TV/Zoom & scam popups" ;;
    faber-office-easy)   echo "Office Easy suite (11 skills): Docs/Word, Sheets/Excel, Drive share, Gmail, Slides, Forms, PDF sign & scan" ;;
    faber-ai-easy)       echo "AI Easy suite (11 skills): beginner prompts, privacy rules, fact-checking, photos, voice, study & work" ;;
    faber-online-life)   echo "Online Life suite (11 skills): e-wallets, safe cards, recovery, Smart TV, gov portals, social & deliveries" ;;
    faber-git)           echo "Local Git MCP: status, branch/stash inspector, diff stat, conflict & commit prep (local-only)" ;;
    faber-test)          echo "Local Test Runner MCP: auto-detect Vitest/Jest/Pytest/Go/Cargo/Playwright & test files (local-only)" ;;
    faber-deps)          echo "Local Dependency Auditor MCP: manifests, lockfiles, CVEs & safe semver upgrades (local-only)" ;;
    faber-perf)          echo "Local Benchmark & Profiler MCP: localhost HTTP p50/p95/p99 latency bench & profiling (local-only)" ;;
    faber-mock)          echo "Local Mock API MCP: scan OpenAPI/JSON specs for offline mock routes & error testing (local-only)" ;;
    faber-media)         echo "Local Media Pipeline MCP: scan oversized images/videos & guide FFmpeg/Sharp optimization (local-only)" ;;
    faber-ssh)           echo "Local SSH Diagnostics MCP: safely list ~/.ssh/config hosts & read-only remote checks (local-only)" ;;
    faber-cron)          echo "Local Scheduler MCP: detect project/OS cron, Task Scheduler, launchd & systemd timers (local-only)" ;;
    faber-ast)           echo "Local Codebase AST MCP: scan TS/JS/Py/Go/Rust files for size hotspots & exports (local-only)" ;;
    faber-schema)        echo "Local Schema Diff MCP: discover OpenAPI/GraphQL/Prisma/JSON schemas & catch breaks (local-only)" ;;
    faber-cert)          echo "Local HTTPS/TLS Cert MCP: inspect peer cert expiry/SANs & guide mkcert dev certs (local-only)" ;;
    faber-bench-db)      echo "Local SQL Query-Plan MCP: lint slow SQL anti-patterns & guide EXPLAIN ANALYZE (local-only)" ;;
    faber-i18n)          echo "Local i18n Key Auditor MCP: compare locale JSONs for missing/extra keys & variables (local-only)" ;;
    faber-backup)        echo "Local Snapshot & Checksum MCP: SHA-256 project manifests & clean pre-refactor backups (local-only)" ;;
    faber-arch)          echo "Arch suite (11 skills): system design, DB modeling, cache, queues, rate limits, outbox & ADRs" ;;
    faber-sec-dev)       echo "Sec Dev suite (11 skills): OWASP audit, STRIDE, Argon2id/AES-GCM, RBAC, CSP, SSRF & incidents" ;;
    faber-ai-eng)        echo "AI Eng suite (11 skills): RAG, LLM evals, fine-tuning, tool schemas, caching, guardrails & agents" ;;
    faber-mobile)        echo "Mobile suite (11 skills): RN perf, Flutter arch, App/Play Store, push, offline sync, deep links & IAP" ;;
    faber-qa-auto)       echo "QA Auto suite (11 skills): test plans, units, Playwright E2E, contracts, flaky fix, k6 & release gates" ;;
    faber-marketing)     echo "Marketing suite (11 skills): ICP, landing copy, ad angles, emails, launches, copy audits & positioning" ;;
    faber-photo)         echo "Photo suite (11 skills): exposure, portrait light, product shoots, phone photo, grading, RAW & print" ;;
    faber-video)         echo "Video suite (11 skills): shot lists, edit pacing, B-roll, -14 LUFS audio, Shorts, YT retention & LUTs" ;;
    faber-fitness)       echo "Fitness suite (11 skills, non-medical): lifting, 5K run, mobility, warmups, home gym, protein & races" ;;
    faber-outdoor)       echo "Outdoor suite (11 skills): hike plans, camp packing, Ten Essentials, offline maps, water & LNT" ;;
    faber-design-sys)    echo "Design Sys suite (11 skills): tokens, type scale, grids, component APIs, dark mode, icons & motion" ;;
    faber-ecom)          echo "Ecom suite (11 skills): PDP conversion, cart recovery, SKUs, fulfillment, bundles, UGC & unit econ" ;;
    faber-sales)         echo "Sales suite (11 skills): discovery, objections, demos, follow-ups, BANT, renewals, RFPs & win/loss" ;;
    faber-podcast)       echo "Podcast suite (11 skills): show concept, outlines, guest prep, -16 LUFS chain, clips, RSS & sponsors" ;;
    faber-events)        echo "Events suite (11 skills): briefs, run-of-show, blind CFP, venues, AV check, check-in & hackathons" ;;
    faber-teach-tech)    echo "Teach Tech suite (11 skills): curricula, code labs, rubrics, live demos, capstones & PR feedback" ;;
    faber-diy-wood)      echo "DIY Wood suite (11 skills): cut lists, joinery, species, finishes, saw safety, jigs & shelf sag" ;;
    faber-cycling)       echo "Cycling suite (11 skills): bike fit, chain lube, flats, brakes, indexing, touring & night lights" ;;
    faber-chess)         echo "Chess suite (11 skills): game reviews, tactics, openings, endgames, blunder fix, clocks & OTB prep" ;;
    faber-baking)        echo "Baking suite (11 skills): baker pct, starter, bulk ferm, crumb read, lamination, choux & tempering" ;;
    faber-sysinfo)       echo "Local SysInfo MCP: OS, CPU/RAM, installed dev runtimes & safe cache-bloat checks (local-only)" ;;
    faber-regex)         echo "Local Regex Lab MCP: live file/sample regex testing, capture groups & ReDoS checks (local-only)" ;;
    faber-openapi)       echo "Local OpenAPI MCP: parse local OpenAPI specs into endpoint lists & typed fetch/curl (local-only)" ;;
    faber-fonts)         echo "Local Fonts Auditor MCP: scan local .woff2/.ttf/.otf weights & catch unsubsetted bloat (local-only)" ;;
    faber-scaffold)      echo "Local Scaffold Auditor MCP: check missing README, LICENSE, .gitignore, .env.example & CI (local-only)" ;;
    faber-diff)          echo "Local Config Diff MCP: structural JSON key diff with automatic secret masking (local-only)" ;;
    faber-cloud)         echo "Cloud suite (11 skills): IAM OIDC, VPC, S3/R2 security, CDN, serverless, Terraform, DR & FinOps" ;;
    faber-data-eng)      echo "Data Eng suite (11 skills): idempotent ETL, dbt, CDC, Parquet, data quality, Airflow & backfills" ;;
    faber-rust-go)       echo "Rust & Go suite (11 skills): borrow checker, Go concurrency, WASM, CLIs, gRPC, Tokio & tiny bins" ;;
    faber-ux-res)        echo "UX Res suite (11 skills): Mom-Test interviews, 5-user usability, card sort, JTBD, heuristics & synth" ;;
    faber-freelance)     echo "Freelance suite (11 skills): retainers, change orders, true rates, SOWs, red flags, handoff & tax" ;;
    faber-3d-art)        echo "3D Art suite (11 skills): quad topology, UVs, PBR textures, rigs, baking, LODs, AgX & glTF/FBX" ;;
    faber-swim-tri)      echo "Swim & Tri suite (11 skills, non-medical): freestyle, breathing, drills, open water, sprint tri & T1/T2" ;;
    faber-aquatic)       echo "Aquatic suite (11 skills): aquascapes, CO2, algae fixes, fish compat, bio-filters, shrimp & ponds" ;;
    faber-plant-in)      echo "Plant In suite (11 skills): light meter, overwatering, aroid soil, nodes, pests, orchids & pet-safe" ;;
    faber-board-rpg)     echo "Board & RPG suite (11 skills): prototypes, dice math, rulebooks, mini painting, Session 0 & pacing" ;;
    faber-print-shop)    echo "Print Shop suite (11 skills): CMYK bleed/DPI, tarps, die-cut stickers, costing, GSM, biz cards & proofs" ;;
    faber-apparel)       echo "Apparel suite (11 skills): sublimation jerseys, DTF/screen/embroidery, size grading, press & placement" ;;
    faber-id-merch)      echo "ID & Merch suite (11 skills): CR80 PVC IDs, ID laces/lanyards, 11oz/15oz mugs, tumblers, totes & swag" ;;
    faber-celebrate)     echo "Celebrate suite (11 skills): invites, backdrops, party printables, certs, debuts, baptisms & fiestas" ;;
    faber-logo-seal)     echo "Logo & Seal suite (11 skills): barangay/LGU/school seals, formal crests, wordmarks, esports & flat SVGs" ;;
    faber-merch-design)  echo "Merch Design suite (11 skills): flat jersey/shirt/tarp art, print fonts/colors, patterns & Canva export" ;;
    faber-souvenirs)     echo "Souvenirs suite (11 skills): wall/desk calendars, planners, fans, umbrellas, pins, plaques & inserts" ;;
    faber-id-photo)      echo "ID Photo suite (11 skills): 2x2, 1x1, passport/visa, American coat/suit, blazer, colored shirt, Barong, toga & 4R sheets" ;;
    faber-headshot)      echo "Headshot suite (11 skills): LinkedIn/exec portraits, uniform IDs, hair/glasses cleanup, backdrops & phone prep" ;;
    faber-doc-digitize)  echo "Doc Digitize suite (11 skills): paper scan flatten, transparent signature extraction, faithful retype, OCR, tables & forms" ;;
    faber-doc-tools)     echo "Doc Tools suite (11 skills): true PII redaction, watermarks, PDF compress, templates, mail-merge, Bates & PDF/A" ;;
  esac
}

resolve_servers() {
  local raw="$1"
  local out=()
  IFS=', ' read -r -a tokens <<< "$raw"
  for t in "${tokens[@]}"; do
    [[ -z "$t" ]] && continue
    local low
    low="$(echo "$t" | tr '[:upper:]' '[:lower:]')"
    case "$low" in
      all) printf '%s\n' "${ALL_SERVERS[@]}"; return ;;
      1|sql|faber-sql)             out+=(faber-sql) ;;
      2|nosql|faber-nosql)         out+=(faber-nosql) ;;
      3|api|faber-api)             out+=(faber-api) ;;
      4|env|faber-env)             out+=(faber-env) ;;
      5|seed|faber-seed)           out+=(faber-seed) ;;
      6|optimizer|faber-optimizer) out+=(faber-optimizer) ;;
      7|anti-slop|faber-anti-slop) out+=(faber-anti-slop) ;;
      8|web|faber-web)             out+=(faber-web) ;;
      9|utility|faber-utility)     out+=(faber-utility) ;;
      10|ports|faber-ports)        out+=(faber-ports) ;;
      11|docker|faber-docker)      out+=(faber-docker) ;;
      12|mail|faber-mail)          out+=(faber-mail) ;;
      13|logs|faber-logs)          out+=(faber-logs) ;;
      14|auth|faber-auth)          out+=(faber-auth) ;;
      15|assets|faber-assets)      out+=(faber-assets) ;;
      16|docs|documentation|faber-documentation) out+=(faber-documentation) ;;
      17|qa|qa-design|faber-qa-design)         out+=(faber-qa-design) ;;
      18|phase|faber-phase)                     out+=(faber-phase) ;;
      19|qa-server|faber-qa-server)             out+=(faber-qa-server) ;;
      20|qa-db|qa-database|faber-qa-database)   out+=(faber-qa-database) ;;
      21|migrate|faber-migrate)                 out+=(faber-migrate) ;;
      22|mvc|faber-mvc)                         out+=(faber-mvc) ;;
      23|cloudinary|faber-cloudinary)           out+=(faber-cloudinary) ;;
      24|clean|clean-code|faber-clean-code)     out+=(faber-clean-code) ;;
      25|brevo|faber-brevo)                     out+=(faber-brevo) ;;
      26|wind|faber-wind)                       out+=(faber-wind) ;;
      27|run-dev|faber-run-dev)                 out+=(faber-run-dev) ;;
      28|deploy|faber-deploy)                   out+=(faber-deploy) ;;
      29|motion|faber-motion)                   out+=(faber-motion) ;;
      30|student|faber-student)                 out+=(faber-student) ;;
      31|teacher|faber-teacher)                 out+=(faber-teacher) ;;
      32|work|faber-work)                       out+=(faber-work) ;;
      33|browser|faber-browser)                 out+=(faber-browser) ;;
      34|finance|faber-finance)                 out+=(faber-finance) ;;
      35|creator|faber-creator)                 out+=(faber-creator) ;;
      36|legal-plain|faber-legal-plain)         out+=(faber-legal-plain) ;;
      37|health-info|faber-health-info)         out+=(faber-health-info) ;;
      38|accessibility|a11y|faber-accessibility) out+=(faber-accessibility) ;;
      39|translate|faber-translate)             out+=(faber-translate) ;;
      40|studio|faber-studio)                   out+=(faber-studio) ;;
      41|hardware|faber-hardware)               out+=(faber-hardware) ;;
      42|agri|faber-agri)                       out+=(faber-agri) ;;
      43|pets|faber-pets)                       out+=(faber-pets) ;;
      44|auto|faber-auto)                       out+=(faber-auto) ;;
      45|food|faber-food)                       out+=(faber-food) ;;
      46|realty|faber-realty)                   out+=(faber-realty) ;;
      47|games|faber-games)                     out+=(faber-games) ;;
      48|parent|faber-parent)                   out+=(faber-parent) ;;
      49|nonprofit|faber-nonprofit)             out+=(faber-nonprofit) ;;
      50|music|faber-music)                     out+=(faber-music) ;;
      51|files|faber-files)                     out+=(faber-files) ;;
      52|convert|faber-convert)                 out+=(faber-convert) ;;
      53|pdf|faber-pdf)                         out+=(faber-pdf) ;;
      54|clip|faber-clip)                       out+=(faber-clip) ;;
      55|qr|faber-qr)                           out+=(faber-qr) ;;
      56|pkm|faber-pkm)                         out+=(faber-pkm) ;;
      57|focus|faber-focus)                     out+=(faber-focus) ;;
      58|automate|faber-automate)               out+=(faber-automate) ;;
      59|shop|faber-shop)                       out+=(faber-shop) ;;
      60|life-admin|faber-life-admin)           out+=(faber-life-admin) ;;
      61|social|faber-social)                   out+=(faber-social) ;;
      62|mind|faber-mind)                       out+=(faber-mind) ;;
      63|style|faber-style)                     out+=(faber-style) ;;
      64|elder|faber-elder)                     out+=(faber-elder) ;;
      65|lang-learn|faber-lang-learn)           out+=(faber-lang-learn) ;;
      66|hobby|faber-hobby)                     out+=(faber-hobby) ;;
      67|product|faber-product)                 out+=(faber-product) ;;
      68|data|faber-data)                       out+=(faber-data) ;;
      69|career|faber-career)                   out+=(faber-career) ;;
      70|writing|faber-writing)                 out+=(faber-writing) ;;
      71|cyber|faber-cyber)                     out+=(faber-cyber) ;;
      72|home|faber-home)                       out+=(faber-home) ;;
      73|comm|faber-comm)                       out+=(faber-comm) ;;
      74|devops|faber-devops)                   out+=(faber-devops) ;;
      75|debunk|faber-debunk)                   out+=(faber-debunk) ;;
      76|think|faber-think)                     out+=(faber-think) ;;
      77|story|faber-story)                     out+=(faber-story) ;;
      78|memory|faber-memory)                   out+=(faber-memory) ;;
      79|spaces|faber-spaces)                   out+=(faber-spaces) ;;
      80|civic|faber-civic)                     out+=(faber-civic) ;;
      81|vintage|faber-vintage)                 out+=(faber-vintage) ;;
      82|sky|faber-sky)                         out+=(faber-sky) ;;
      83|craft-bar|faber-craft-bar)             out+=(faber-craft-bar) ;;
      84|green|faber-green)                     out+=(faber-green) ;;
      85|travel|faber-travel)                   out+=(faber-travel) ;;
      86|wedding|faber-wedding)                 out+=(faber-wedding) ;;
      87|beauty|faber-beauty)                   out+=(faber-beauty) ;;
      88|baby|faber-baby)                       out+=(faber-baby) ;;
      89|host|faber-host)                       out+=(faber-host) ;;
      90|biz-local|faber-biz-local)             out+=(faber-biz-local) ;;
      91|speak|faber-speak)                     out+=(faber-speak) ;;
      92|commute|faber-commute)                 out+=(faber-commute) ;;
      93|phone-help|faber-phone-help)           out+=(faber-phone-help) ;;
      94|pc-help|faber-pc-help)                 out+=(faber-pc-help) ;;
      95|office-easy|faber-office-easy)         out+=(faber-office-easy) ;;
      96|ai-easy|faber-ai-easy)                 out+=(faber-ai-easy) ;;
      97|online-life|faber-online-life)         out+=(faber-online-life) ;;
      98|git|faber-git)                         out+=(faber-git) ;;
      99|test|faber-test)                       out+=(faber-test) ;;
      100|deps|faber-deps)                      out+=(faber-deps) ;;
      101|perf|faber-perf)                      out+=(faber-perf) ;;
      102|mock|faber-mock)                      out+=(faber-mock) ;;
      103|media|faber-media)                    out+=(faber-media) ;;
      104|ssh|faber-ssh)                        out+=(faber-ssh) ;;
      105|cron|faber-cron)                      out+=(faber-cron) ;;
      106|ast|faber-ast)                        out+=(faber-ast) ;;
      107|schema|faber-schema)                  out+=(faber-schema) ;;
      108|cert|faber-cert)                      out+=(faber-cert) ;;
      109|bench-db|faber-bench-db)              out+=(faber-bench-db) ;;
      110|i18n|faber-i18n)                      out+=(faber-i18n) ;;
      111|backup|faber-backup)                  out+=(faber-backup) ;;
      112|arch|faber-arch)                      out+=(faber-arch) ;;
      113|sec-dev|faber-sec-dev)                out+=(faber-sec-dev) ;;
      114|ai-eng|faber-ai-eng)                  out+=(faber-ai-eng) ;;
      115|mobile|faber-mobile)                  out+=(faber-mobile) ;;
      116|qa-auto|faber-qa-auto)                out+=(faber-qa-auto) ;;
      117|marketing|faber-marketing)            out+=(faber-marketing) ;;
      118|photo|faber-photo)                    out+=(faber-photo) ;;
      119|video|faber-video)                    out+=(faber-video) ;;
      120|fitness|faber-fitness)                out+=(faber-fitness) ;;
      121|outdoor|faber-outdoor)                out+=(faber-outdoor) ;;
      122|design-sys|faber-design-sys)          out+=(faber-design-sys) ;;
      123|ecom|faber-ecom)                      out+=(faber-ecom) ;;
      124|sales|faber-sales)                    out+=(faber-sales) ;;
      125|podcast|faber-podcast)                out+=(faber-podcast) ;;
      126|events|faber-events)                  out+=(faber-events) ;;
      127|teach-tech|faber-teach-tech)          out+=(faber-teach-tech) ;;
      128|diy-wood|faber-diy-wood)              out+=(faber-diy-wood) ;;
      129|cycling|faber-cycling)                out+=(faber-cycling) ;;
      130|chess|faber-chess)                    out+=(faber-chess) ;;
      131|baking|faber-baking)                  out+=(faber-baking) ;;
      132|sysinfo|faber-sysinfo)                out+=(faber-sysinfo) ;;
      133|regex|faber-regex)                    out+=(faber-regex) ;;
      134|openapi|faber-openapi)                out+=(faber-openapi) ;;
      135|fonts|faber-fonts)                    out+=(faber-fonts) ;;
      136|scaffold|faber-scaffold)              out+=(faber-scaffold) ;;
      137|diff|faber-diff)                      out+=(faber-diff) ;;
      138|cloud|faber-cloud)                    out+=(faber-cloud) ;;
      139|data-eng|faber-data-eng)              out+=(faber-data-eng) ;;
      140|rust-go|faber-rust-go)                out+=(faber-rust-go) ;;
      141|ux-res|faber-ux-res)                  out+=(faber-ux-res) ;;
      142|freelance|faber-freelance)            out+=(faber-freelance) ;;
      143|3d-art|faber-3d-art)                  out+=(faber-3d-art) ;;
      144|swim-tri|faber-swim-tri)              out+=(faber-swim-tri) ;;
      145|aquatic|faber-aquatic)                out+=(faber-aquatic) ;;
      146|plant-in|faber-plant-in)              out+=(faber-plant-in) ;;
      147|board-rpg|faber-board-rpg)            out+=(faber-board-rpg) ;;
      148|print-shop|faber-print-shop)          out+=(faber-print-shop) ;;
      149|apparel|faber-apparel)                out+=(faber-apparel) ;;
      150|id-merch|faber-id-merch)              out+=(faber-id-merch) ;;
      151|celebrate|faber-celebrate)            out+=(faber-celebrate) ;;
      152|logo-seal|faber-logo-seal)            out+=(faber-logo-seal) ;;
      153|merch-design|faber-merch-design)      out+=(faber-merch-design) ;;
      154|souvenirs|faber-souvenirs)            out+=(faber-souvenirs) ;;
      155|id-photo|faber-id-photo)              out+=(faber-id-photo) ;;
      156|headshot|faber-headshot)              out+=(faber-headshot) ;;
      157|doc-digitize|faber-doc-digitize)      out+=(faber-doc-digitize) ;;
      158|doc-tools|faber-doc-tools)            out+=(faber-doc-tools) ;;
      a)
        for s in "${ALL_SERVERS[@]}"; do
          server_ready "$s" && out+=("$s")
        done
        ;;
      *) echo "Warning: unknown server '$t' — skipping." >&2 ;;
    esac
  done
  printf '%s\n' "${out[@]}" | awk '!seen[$0]++'
}

resolve_agents() {
  local raw="$1"
  local out=()
  IFS=', ' read -r -a tokens <<< "$raw"
  for t in "${tokens[@]}"; do
    [[ -z "$t" ]] && continue
    local low
    low="$(echo "$t" | tr '[:upper:]' '[:lower:]')"
    case "$low" in
      15|all) printf '%s\n' "${ALL_AGENTS[@]}"; return ;;
      1|antigravity)     out+=(antigravity) ;;
      2|claude-code)     out+=(claude-code) ;;
      3|claude-desktop)  out+=(claude-desktop) ;;
      4|cursor)          out+=(cursor) ;;
      5|windsurf)        out+=(windsurf) ;;
      6|gemini)          out+=(gemini) ;;
      7|codex)           out+=(codex) ;;
      8|copilot)         out+=(copilot) ;;
      9|cline)           out+=(cline) ;;
      10|roo-code)       out+=(roo-code) ;;
      11|devin)          out+=(devin) ;;
      12|opencode)       out+=(opencode) ;;
      13|continue)       out+=(continue) ;;
      14|zed)            out+=(zed) ;;
      custom)            out+=(custom) ;;
      *) echo "Warning: unknown agent '$t' — skipping." >&2 ;;
    esac
  done
  printf '%s\n' "${out[@]}" | awk '!seen[$0]++'
}

agent_config_info() {
  local name="$1"
  local os vscode_user claude_desktop
  os="$(uname -s)"
  vscode_user="$HOME/.config/Code/User"
  claude_desktop="$HOME/.config/Claude/claude_desktop_config.json"
  if [[ "$os" == "Darwin" ]]; then
    vscode_user="$HOME/Library/Application Support/Code/User"
    claude_desktop="$HOME/Library/Application Support/Claude/claude_desktop_config.json"
  fi
  case "$name" in
    antigravity)    echo "$HOME/.gemini/config/mcp_config.json|mcpServers" ;;
    claude-code)    echo "$HOME/.claude.json|mcpServers" ;;
    claude-desktop) echo "$claude_desktop|mcpServers" ;;
    cursor)         echo "$HOME/.cursor/mcp.json|mcpServers" ;;
    windsurf)       echo "$HOME/.codeium/windsurf/mcp_config.json|mcpServers" ;;
    gemini)         echo "$HOME/.gemini/settings.json|mcpServers" ;;
    codex)          echo "$HOME/.codex/config.toml|toml" ;;
    copilot)        echo "$vscode_user/mcp.json|vscodeServers" ;;
    cline)          echo "$vscode_user/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json|cline" ;;
    roo-code)       echo "$vscode_user/globalStorage/rooveterinaryinc.roo-cline/settings/mcp_settings.json|cline" ;;
    devin)          echo "$HOME/.config/devin/mcp_config.json|mcpServers" ;;
    opencode)       echo "$HOME/.config/opencode/opencode.json|opencode" ;;
    continue)       echo "$HOME/.continue/config.json|continue" ;;
    zed)            echo "$HOME/.config/zed/settings.json|zed" ;;
    custom)         echo "$CONFIG_PATH|mcpServers" ;;
  esac
}

ensure_repo_source() {
  local is_update="$1"
  if [[ -d "$INSTALL_DIR/mcp" ]]; then
    if [[ "$is_update" == true && -d "$INSTALL_DIR/.git" ]] && command -v git >/dev/null 2>&1; then
      echo "  Updating repository in $INSTALL_DIR ..."
      [[ "$DRY_RUN" == true ]] || (cd "$INSTALL_DIR" && git pull --ff-only)
    fi
    return
  fi
  echo "  Downloading Faber MCP to $INSTALL_DIR ..."
  [[ "$DRY_RUN" == true ]] && return
  if command -v git >/dev/null 2>&1; then
    git clone --depth 1 --branch "$BRANCH" "https://github.com/$REPO_SLUG.git" "$INSTALL_DIR"
  else
    local tmp
    tmp="$(mktemp -d)"
    curl -fsSL "https://github.com/$REPO_SLUG/archive/refs/heads/$BRANCH.tar.gz" | tar -xz -C "$tmp"
    mkdir -p "$(dirname "$INSTALL_DIR")"
    mv "$tmp"/* "$INSTALL_DIR"
    rm -rf "$tmp"
  fi
}

SHARED_RUNNER_BUILT=false

build_shared_runner() {
  [[ "$SHARED_RUNNER_BUILT" == true ]] && return
  local srv_dir="$INSTALL_DIR/server"
  [[ ! -f "$srv_dir/package.json" ]] && return
  echo "  [faber-shared-runner] Building shared local suite runner (once for all suite packs)..."
  if [[ "$DRY_RUN" == true ]]; then
    SHARED_RUNNER_BUILT=true
    return
  fi
  (
    cd "$srv_dir"
    if command -v bun >/dev/null 2>&1; then bun install && bun run build; else npm install && npm run build; fi
  )
  SHARED_RUNNER_BUILT=true
}

build_server() {
  local srv="$1"
  local pkg="$INSTALL_DIR/mcp/$srv"
  if [[ -f "$pkg/package.json" ]] && grep -q '"faberSharedRunner":[[:space:]]*true' "$pkg/package.json"; then
    build_shared_runner
    if [[ "$DRY_RUN" != true ]]; then
      mkdir -p "$pkg/dist"
      cat > "$pkg/dist/index.js" <<'EOF'
#!/usr/bin/env node
import { runLocalSuiteServer } from "../../../server/dist/localSuite.js";
runLocalSuiteServer(import.meta.url).catch((err) => { console.error(err); process.exit(1); });
EOF
    fi
    echo "  [$srv] Ready (uses shared local MCP stdio runner)."
    return
  fi
  echo "  [$srv] Installing dependencies and building..."
  [[ "$DRY_RUN" == true ]] && return
  (
    cd "$pkg"
    if command -v bun >/dev/null 2>&1; then bun install; else npm install; fi
    node node_modules/typescript/bin/tsc
  )
}

update_json_config() {
  local file_path="$1"
  local format="$2"
  local remove_flag="$3"
  local servers_csv="$4"
  if [[ "$DRY_RUN" == true ]]; then
    local verb="Write"
    [[ "$remove_flag" == true ]] && verb="Remove"
    echo "  [dry-run] $verb [$servers_csv] in $file_path ($format)"
    return
  fi
  mkdir -p "$(dirname "$file_path")"
  node - "$file_path" "$format" "$remove_flag" "$servers_csv" "$INSTALL_DIR" "$DB_HOST" "$DB_PORT" "$DB_USER" "$DB_PASSWORD" "$DATABASE" <<'NODE'
const fs = require('fs');
const path = require('path');
const [filePath, format, removeFlag, serversCsv, installDir, dbHost, dbPort, dbUser, dbPass, dbName] = process.argv.slice(2);
const remove = removeFlag === 'true';
const servers = serversCsv.split(',').filter(Boolean);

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

const envFor = (srv) => {
  if (srv !== 'faber-sql') return {};
  const e = { FABER_SQL_HOST: dbHost, FABER_SQL_PORT: dbPort, FABER_SQL_USER: dbUser, FABER_SQL_PASSWORD: dbPass };
  if (dbName) e.FABER_SQL_DATABASE = dbName;
  return e;
};
const entryFor = (srv) => path.join(installDir, 'mcp', srv, 'dist', 'index.js').replace(/\\/g, '/');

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
console.log(`  Updated ${filePath}`);
NODE
}

update_antigravity_plugin() {
  local remove_flag="$1"
  local servers_csv="$2"
  local plugin_dir="$HOME/.gemini/config/plugins/faber-mcp"
  if [[ "$remove_flag" == true ]]; then
    if [[ "$DRY_RUN" == true ]]; then
      echo "  [dry-run] Remove Antigravity plugin $plugin_dir"
      return
    fi
    rm -rf "$plugin_dir" "$HOME/.gemini/config/plugins/faber-sql"
    echo "  Removed Antigravity plugin $plugin_dir"
    return
  fi
  if [[ "$DRY_RUN" == true ]]; then
    echo "  [dry-run] Install Antigravity plugin [$servers_csv] to $plugin_dir"
    return
  fi
  rm -rf "$plugin_dir" "$HOME/.gemini/config/plugins/faber-sql"
  mkdir -p "$plugin_dir"
  for item in plugin.json README.md PROMPTS.md skills rules icons; do
    [[ -e "$INSTALL_DIR/$item" ]] && cp -R "$INSTALL_DIR/$item" "$plugin_dir/$item"
  done
  update_json_config "$plugin_dir/mcp_config.json" "mcpServers" "false" "$servers_csv"
  echo "  Installed Antigravity plugin (with all skills) to $plugin_dir"
}

sync_agent_skills() {
  local remove_flag="$1"
  local src_skills="$INSTALL_DIR/skills"
  [[ -d "$src_skills" ]] || return 0
  local dest_roots=()
  local add_agents_dir=false
  local add_zed_rules=false
  for t in "${TARGETS[@]}"; do
    [[ "$t" == "claude-code" ]] && dest_roots+=("$HOME/.claude/skills")
    [[ "$t" == "codex" || "$t" == "zed" ]] && add_agents_dir=true
    [[ "$t" == "zed" ]] && add_zed_rules=true
  done
  [[ "$add_agents_dir" == true ]] && dest_roots+=("$HOME/.agents/skills")
  for root in "${dest_roots[@]+"${dest_roots[@]}"}"; do
    if [[ "$DRY_RUN" == true ]]; then
      echo "  [dry-run] Sync skills in $root (remove=$remove_flag)"
      continue
    fi
    [[ "$remove_flag" == true ]] || mkdir -p "$root"
    for d in "$src_skills"/*/; do
      [[ -f "$d/SKILL.md" ]] || continue
      local name
      name="$(basename "$d")"
      if [[ "$remove_flag" == true ]]; then
        rm -rf "$root/$name"
      else
        rm -rf "$root/$name"
        cp -R "$d" "$root/$name"
      fi
    done
    echo "  Synced skills in $root"
  done
  if [[ "$add_zed_rules" == true ]]; then
    local zed_rules="$HOME/.config/zed/AGENTS.md"
    if [[ "$remove_flag" == true ]]; then
      [[ "$DRY_RUN" == true ]] || rm -f "$zed_rules"
    elif [[ -f "$INSTALL_DIR/rules/AGENTS.md" ]]; then
      if [[ "$DRY_RUN" == true ]]; then
        echo "  [dry-run] Copy rules/AGENTS.md to $zed_rules"
      else
        mkdir -p "$(dirname "$zed_rules")"
        cp "$INSTALL_DIR/rules/AGENTS.md" "$zed_rules"
        echo "  Synced global instructions to $zed_rules"
      fi
    fi
  fi
}

run_ram_fix() {
  echo ""
  echo "  Faber MCP — Fix High RAM / Antigravity Crash"
  echo "  --------------------------------------------"
  echo "  Running dozens of faber-* MCP servers spawns a separate Node.js process"
  echo "  per server (~55 MB each, doubled when both Antigravity & Antigravity IDE run)."
  echo "  All 1,218 Faber skills use 0 MB RAM (pure Markdown) and stay 100% intact."
  echo ""

  local plugin_cfg="$HOME/.gemini/config/plugins/faber-mcp/mcp_config.json"
  local ag_main_cfg="$HOME/.gemini/config/mcp_config.json"
  local ag_ide_cfg="$HOME/.gemini/antigravity/mcp_config.json"
  local scan_paths=("$plugin_cfg" "$ag_main_cfg" "$ag_ide_cfg")
  local a info cfg fmt
  for a in "${ALL_AGENTS[@]}"; do
    [[ "$a" == "antigravity" ]] && continue
    info="$(agent_config_info "$a")"
    cfg="${info%%|*}"
    fmt="${info##*|}"
    [[ -n "$cfg" && "$fmt" != "toml" && -f "$cfg" ]] && scan_paths+=("$cfg")
  done

  local paths_csv=""
  local p
  for p in "${scan_paths[@]}"; do
    [[ -f "$p" ]] && paths_csv="${paths_csv:+$paths_csv,}$p"
  done

  local summary
  summary="$(node - "$paths_csv" <<'NODE'
const fs = require('fs');
const paths = [...new Set((process.argv[2] || '').split(',').filter(Boolean))];
let total = 0;
const rows = [];
for (const fp of paths) {
  try {
    const doc = JSON.parse(fs.readFileSync(fp, 'utf8'));
    let cnt = 0;
    for (const key of ['mcpServers', 'servers', 'mcp']) {
      if (doc && doc[key] && typeof doc[key] === 'object') {
        for (const k of Object.keys(doc[key])) {
          if (k.startsWith('faber-')) cnt++;
        }
      }
    }
    if (cnt > 0) {
      total += cnt;
      rows.push(`${fp}|${cnt}`);
    }
  } catch {}
}
console.log(total);
for (const r of rows) console.log(r);
NODE
)"

  local total_before
  total_before="$(printf '%s\n' "$summary" | head -n 1)"
  total_before="${total_before:-0}"
  local live_pids
  live_pids="$(ps -eo pid=,args= 2>/dev/null | awk '/node/ && (/faber-[a-z0-9-]+\/dist\/index\.js/ || /localSuite\.js/) { print $1 }' || true)"
  local live_count=0
  if [[ -n "$live_pids" ]]; then
    live_count="$(printf '%s\n' "$live_pids" | wc -l | tr -d ' ')"
  fi

  if [[ "$total_before" -eq 0 && "$live_count" -eq 0 ]]; then
    echo "  No excessive faber-* MCP server entries or running processes were detected."
    echo "  (Your Antigravity & agent configs are already clean!)"
    echo ""
    return 0
  fi

  echo "  Detected faber-* MCP server registrations:"
  printf '%s\n' "$summary" | tail -n +2 | while IFS='|' read -r fp cnt; do
    [[ -n "$fp" ]] && echo "    - $fp ($cnt faber-* server(s), ~$((cnt * 55)) MB RAM)"
  done
  [[ "$live_count" -gt 0 ]] && echo "    - Live faber-* node processes currently running: $live_count"

  local keep_csv="faber-sql,faber-nosql,faber-env,faber-api,faber-ports"
  if [[ "$YES" != true ]]; then
    echo ""
    echo "  Choose how to fix your faber-* MCP servers:"
    echo "    1) Keep Core Local Dev ONLY (5 servers: sql, nosql, env, api, ports · ~250 MB) [Recommended]"
    echo "    2) Ultra-Light Skills-Only Mode (0 local faber-* MCP processes · 0 MB RAM; all 1,218 skills stay active)"
    echo "    3) Custom — type the exact faber-* server name(s) to keep (e.g. faber-sql,faber-env)"
    echo "    0) Cancel"
    local mode
    mode="$(prompt_read "  Fix mode [1]: " "1")"
    case "$(echo "$mode" | tr '[:upper:]' '[:lower:]')" in
      0|q|quit|exit) echo "  Cancelled."; return 0 ;;
      2) keep_csv="" ;;
      3)
        local raw_keep
        raw_keep="$(prompt_read "  Servers to keep (comma-separated, e.g. faber-sql,faber-env): " "faber-sql,faber-env")"
        keep_csv="$(resolve_servers "$raw_keep" | paste -sd ',' -)"
        ;;
      *) keep_csv="faber-sql,faber-nosql,faber-env,faber-api,faber-ports" ;;
    esac
  fi

  local total_after
  total_after="$(node - "$paths_csv" "$keep_csv" "$ag_main_cfg" "$ag_ide_cfg" "$DRY_RUN" <<'NODE'
const fs = require('fs');
const paths = [...new Set((process.argv[2] || '').split(',').filter(Boolean))];
const keep = new Set((process.argv[3] || '').split(',').map((s) => s.trim()).filter(Boolean));
const agDupes = new Set([process.argv[4], process.argv[5]]);
const dryRun = process.argv[6] === 'true';
let after = 0;

for (const fp of paths) {
  try {
    const doc = JSON.parse(fs.readFileSync(fp, 'utf8'));
    const isDupe = agDupes.has(fp);
    let touched = false;
    for (const key of ['mcpServers', 'servers', 'mcp']) {
      if (!doc || !doc[key] || typeof doc[key] !== 'object') continue;
      for (const name of Object.keys(doc[key])) {
        if (!name.startsWith('faber-')) continue;
        if (isDupe || !keep.has(name)) {
          delete doc[key][name];
          touched = true;
        } else {
          after++;
        }
      }
    }
    if (touched) {
      if (dryRun) {
        console.error(isDupe ? `  [dry-run] Remove duplicate faber-* entries from ${fp}` : `  [dry-run] Trim faber-* entries in ${fp}`);
      } else {
        fs.writeFileSync(fp, JSON.stringify(doc, null, 2) + '\n', 'utf8');
        console.error(isDupe ? `  Cleaned duplicate faber-* entries from ${fp}` : `  Trimmed ${fp} (kept ${keep.size} core server(s))`);
      }
    }
  } catch {}
}
console.log(after);
NODE
)"
  total_after="${total_after:-0}"

  if [[ "$live_count" -gt 0 ]]; then
    if [[ "$DRY_RUN" == true ]]; then
      echo "  [dry-run] Stop $live_count running faber-* node process(es)"
    else
      local pid stopped=0
      for pid in $live_pids; do
        if kill -TERM "$pid" 2>/dev/null; then
          stopped=$((stopped + 1))
        fi
      done
      [[ "$stopped" -gt 0 ]] && echo "  Stopped $stopped stale faber-* node process(es) to free RAM immediately."
    fi
  fi

  local removed=$((total_before - total_after))
  [[ "$removed" -lt 0 ]] && removed=0
  local est_saved=$((removed * 55))
  echo ""
  echo "  Fix Complete!"
  echo "  - Registered faber-* MCP servers: $total_before -> $total_after (estimated ~${est_saved} MB RAM freed per Antigravity window)"
  echo "  - All 1,218 Faber skills & rules remain 100% intact (0 MB RAM)."
  echo ""
  echo "  Sorry for the inconvenience and crashes caused by loading too many faber-* MCP servers!"
  echo "  Please restart Antigravity / Antigravity IDE so the clean, lightweight config takes effect."
  echo ""
}

if [[ -z "$ACTION" ]]; then
  if [[ "$YES" == true ]]; then
    ACTION="install"
  else
    echo ""
    echo "  Faber MCP — Centralized Local MCP Installer"
    echo "  -------------------------------------------"
    echo "  1) Install & register selected MCP server(s)"
    echo "  2) Update repository & rebuild selected server(s)"
    echo "  3) Update ALL currently installed MCP servers & skills"
    echo "  4) Uninstall selected MCP server(s)"
    echo "  5) Fix High RAM / Antigravity Crash (trim excessive faber-* MCP servers & duplicates)"
    echo "  0) Exit"
    c="$(prompt_read "  Select action [1]: " "1")"
    case "$c" in
      0|q|quit|exit) echo "  Cancelled."; exit 0 ;;
      2|update)      ACTION="update" ;;
      3)             ACTION="update"; SERVERS="installed"; AGENT="installed" ;;
      4|uninstall)   ACTION="uninstall" ;;
      5|fix)         ACTION="fix" ;;
      *)             ACTION="install" ;;
    esac
  fi
fi

if [[ "$ACTION" == "fix" ]]; then
  run_ram_fix
  exit 0
fi

REMOVE=false
[[ "$ACTION" == "uninstall" ]] && REMOVE=true

if [[ "$REMOVE" == false ]]; then
  ensure_repo_source "$([[ "$ACTION" == "update" ]] && echo true || echo false)"
fi

detect_installed_servers() {
  local files=("$HOME/.gemini/config/plugins/faber-mcp/mcp_config.json")
  local a info cfg
  for a in "${ALL_AGENTS[@]}"; do
    info="$(agent_config_info "$a")"
    cfg="${info%%|*}"
    [[ -n "$cfg" ]] && files+=("$cfg")
  done
  for s in "${ALL_SERVERS[@]}"; do
    for f in "${files[@]}"; do
      if [[ -f "$f" ]] && grep -qE "(\"$s\"|\[mcp_servers\.$s\])" "$f" 2>/dev/null; then
        echo "$s"
        break
      fi
    done
  done
}

is_server_installed() {
  local target="$1"
  for inst in "${INSTALLED_SERVERS[@]+"${INSTALLED_SERVERS[@]}"}"; do
    [[ "$inst" == "$target" ]] && return 0
  done
  return 1
}

INSTALLED_SERVERS=()
while IFS= read -r line; do [[ -n "$line" ]] && INSTALLED_SERVERS+=("$line"); done < <(detect_installed_servers)

GRAY=$'\033[90m'
RESET=$'\033[0m'

if [[ -z "$SERVERS" ]]; then
  if [[ "$YES" == true ]]; then
    SERVERS="a"
  else
    echo ""
    echo "  Select Faber MCP server(s) (comma-separated, e.g. 1,4 or all):"
    i=1
    for s in "${ALL_SERVERS[@]}"; do
      if [[ "$ACTION" == "update" ]]; then
        if ! is_server_installed "$s"; then
          label="(Not Installed)"
        elif [[ -f "$INSTALL_DIR/mcp/$s/dist/index.js" ]]; then
          label="(Updated)"
        else
          label="(Not Updated)"
        fi
      else
        if is_server_installed "$s"; then
          label="(Installed)"
        else
          label="(Not Installed)"
        fi
      fi
      printf "   %2d) %-20s %s%-16s%s - %s\n" "$i" "$s" "$GRAY" "$label" "$RESET" "$(server_desc "$s")"
      i=$((i + 1))
    done
    echo "    A) All ready servers"
    [[ "$ACTION" == "update" ]] && echo "    U) Update ALL currently installed MCP servers & skills"
    echo "    0) Exit"
    SERVERS="$(prompt_read "  Choice [1]: " "1")"
    case "$(echo "$SERVERS" | tr '[:upper:]' '[:lower:]')" in
      0|q|quit|exit) echo "  Cancelled."; exit 0 ;;
    esac
  fi
fi

SELECTED_SERVERS=()
SERVERS_LOW="$(echo "$SERVERS" | tr '[:upper:]' '[:lower:]')"
if [[ "$SERVERS_LOW" == "installed" || "$SERVERS_LOW" == "u" ]]; then
  SELECTED_SERVERS=("${INSTALLED_SERVERS[@]+"${INSTALLED_SERVERS[@]}"}")
else
  while IFS= read -r line; do [[ -n "$line" ]] && SELECTED_SERVERS+=("$line"); done < <(resolve_servers "$SERVERS")
fi

if [[ "$REMOVE" == false ]]; then
  READY_SERVERS=()
  for s in "${SELECTED_SERVERS[@]}"; do
    if server_ready "$s"; then
      READY_SERVERS+=("$s")
    else
      echo "  Warning: skipping '$s' (scaffolded/planned — no package.json yet)." >&2
    fi
  done
  SELECTED_SERVERS=("${READY_SERVERS[@]+"${READY_SERVERS[@]}"}")
fi

if [[ ${#SELECTED_SERVERS[@]} -eq 0 ]]; then
  echo "  No ready MCP servers selected." >&2
  exit 0
fi

detect_installed_agents() {
  local a info cfg
  for a in "${ALL_AGENTS[@]}"; do
    local found=false
    if [[ "$a" == "antigravity" && -f "$HOME/.gemini/config/plugins/faber-mcp/mcp_config.json" ]]; then
      found=true
    elif [[ "$a" == "claude-code" && -d "$HOME/.claude/skills" ]] && compgen -G "$HOME/.claude/skills/faber-*" >/dev/null 2>&1; then
      found=true
    elif [[ "$a" == "codex" && -d "$HOME/.agents/skills" ]] && compgen -G "$HOME/.agents/skills/faber-*" >/dev/null 2>&1; then
      found=true
    else
      info="$(agent_config_info "$a")"
      cfg="${info%%|*}"
      if [[ -n "$cfg" && -f "$cfg" ]] && grep -qE '(\"faber-[a-z0-9-]+\"|\[mcp_servers\.faber-)' "$cfg" 2>/dev/null; then
        found=true
      fi
    fi
    [[ "$found" == true ]] && echo "$a"
  done
}

INSTALLED_AGENTS=()
while IFS= read -r line; do [[ -n "$line" ]] && INSTALLED_AGENTS+=("$line"); done < <(detect_installed_agents)

is_agent_installed() {
  local target="$1"
  for inst in "${INSTALLED_AGENTS[@]+"${INSTALLED_AGENTS[@]}"}"; do
    [[ "$inst" == "$target" ]] && return 0
  done
  return 1
}

if [[ -z "$AGENT" ]]; then
  if [[ -n "$CONFIG_PATH" ]]; then
    AGENT="custom"
  elif [[ "$YES" == true ]]; then
    AGENT="antigravity"
  else
    echo ""
    echo "  Select target AI agent(s) (comma-separated, e.g. 1,4 or I/15):"
    i=1
    for a in "${ALL_AGENTS[@]}"; do
      if is_agent_installed "$a"; then alabel="(Installed)"; else alabel="(Not Installed)"; fi
      printf "   %2d) %-16s %s%s%s\n" "$i" "$a" "$GRAY" "$alabel" "$RESET"
      i=$((i + 1))
    done
    echo "   15) All agents"
    echo "    I) Auto-update ALL agents that already have Faber MCP/skills installed"
    echo "    0) Exit"
    AGENT="$(prompt_read "  Choice [1]: " "1")"
    case "$(echo "$AGENT" | tr '[:upper:]' '[:lower:]')" in
      0|q|quit|exit) echo "  Cancelled."; exit 0 ;;
    esac
  fi
fi

TARGETS=()
AGENT_LOW="$(echo "$AGENT" | tr '[:upper:]' '[:lower:]')"
if [[ "$AGENT_LOW" == "i" || "$AGENT_LOW" == "installed" ]]; then
  TARGETS=("${INSTALLED_AGENTS[@]+"${INSTALLED_AGENTS[@]}"}")
else
  while IFS= read -r line; do [[ -n "$line" ]] && TARGETS+=("$line"); done < <(resolve_agents "$AGENT")
fi

if [[ ${#TARGETS[@]} -eq 0 ]]; then
  echo "  No valid AI agents selected (or no existing Faber MCP/skills installations found)." >&2
  exit 0
fi
echo "  Target AI agent(s): ${TARGETS[*]}"

if [[ "$REMOVE" == false ]]; then
  for s in "${SELECTED_SERVERS[@]}"; do
    build_server "$s"
  done
fi

SERVERS_CSV="$(IFS=,; echo "${SELECTED_SERVERS[*]}")"

for t in "${TARGETS[@]}"; do
  if [[ "$t" == "antigravity" || "$INSTALL_PLUGIN" == true ]]; then
    update_antigravity_plugin "$REMOVE" "$SERVERS_CSV"
    break
  fi
done

sync_agent_skills "$REMOVE"

for t in "${TARGETS[@]}"; do
  if [[ "$t" == "antigravity" ]]; then
    info="$(agent_config_info antigravity)"
    cfg="${info%%|*}"
    [[ -f "$cfg" ]] && update_json_config "$cfg" "mcpServers" "true" "$SERVERS_CSV"
    continue
  fi
  info="$(agent_config_info "$t")"
  cfg="${info%%|*}"
  fmt="${info##*|}"
  [[ -z "$cfg" ]] && continue
  if [[ "$fmt" == "toml" ]]; then
    echo "  Note: update Codex TOML manually from configs/codex.toml for [$SERVERS_CSV]."
  else
    update_json_config "$cfg" "$fmt" "$REMOVE" "$SERVERS_CSV"
    if [[ "$t" == "devin" ]]; then
      update_json_config "$HOME/.codeium/windsurf/mcp_config.json" "mcpServers" "$REMOVE" "$SERVERS_CSV"
    fi
  fi
done

echo ""
if [[ "$REMOVE" == true ]]; then
  echo "  Removed [$SERVERS_CSV] from selected agent config(s)."
else
  echo "  Installed [$SERVERS_CSV]! Restart your AI agent to load the tools."
fi

install_browser_extension() {
  local src_ext="$INSTALL_DIR/mcp/faber-browser/extension"
  local dest_ext="$INSTALL_DIR/extensions/faber-browser"
  [[ -d "$src_ext" ]] || { echo "  Warning: extension folder not found at $src_ext" >&2; return 0; }

  local verb="Installed"
  [[ -f "$dest_ext/manifest.json" || "$ACTION" == "update" ]] && verb="Updated"
  mkdir -p "$dest_ext"
  cp -rf "$src_ext/"* "$dest_ext/"

  local ver
  ver="$(grep -oE '"version"[[:space:]]*:[[:space:]]*"[^"]+"' "$dest_ext/manifest.json" | head -n1 | cut -d'"' -f4)"
  echo ""
  echo "  [Faber Browser Extension] $verb v${ver:-unknown} -> $dest_ext"

  local names=() urls=() cmds=()
  if [[ "$(uname -s)" == "Darwin" ]]; then
    [[ -d "/Applications/Google Chrome.app" ]] && names+=("Google Chrome") && urls+=("chrome://extensions") && cmds+=("open -a 'Google Chrome'")
    [[ -d "/Applications/Brave Browser.app" ]] && names+=("Brave") && urls+=("brave://extensions") && cmds+=("open -a 'Brave Browser'")
    [[ -d "/Applications/Microsoft Edge.app" ]] && names+=("Microsoft Edge") && urls+=("edge://extensions") && cmds+=("open -a 'Microsoft Edge'")
    [[ -d "/Applications/Vivaldi.app" ]] && names+=("Vivaldi") && urls+=("vivaldi://extensions") && cmds+=("open -a 'Vivaldi'")
    [[ -d "/Applications/Firefox.app" ]] && names+=("Firefox") && urls+=("about:debugging#/runtime/this-firefox") && cmds+=("open -a 'Firefox'")
  else
    command -v google-chrome >/dev/null 2>&1 && names+=("Google Chrome") && urls+=("chrome://extensions") && cmds+=("google-chrome")
    command -v chromium >/dev/null 2>&1 && names+=("Chromium") && urls+=("chrome://extensions") && cmds+=("chromium")
    command -v brave-browser >/dev/null 2>&1 && names+=("Brave") && urls+=("brave://extensions") && cmds+=("brave-browser")
    command -v microsoft-edge >/dev/null 2>&1 && names+=("Microsoft Edge") && urls+=("edge://extensions") && cmds+=("microsoft-edge")
    command -v vivaldi >/dev/null 2>&1 && names+=("Vivaldi") && urls+=("vivaldi://extensions") && cmds+=("vivaldi")
    command -v firefox >/dev/null 2>&1 && names+=("Firefox") && urls+=("about:debugging#/runtime/this-firefox") && cmds+=("firefox")
  fi

  if [[ ${#names[@]} -eq 0 ]]; then
    echo "  Load unpacked folder in your Chromium browser: $dest_ext"
    return 0
  fi

  local bchoice="1"
  if [[ "$YES" != true ]]; then
    echo "  Select browser(s) to open extensions page for load/reload (comma-separated, A=all, 0=skip):"
    local idx=1
    for nm in "${names[@]}"; do
      if [[ "$nm" == "Firefox" ]]; then
        echo "   $idx) $nm (temporary add-on via manifest.json)"
      else
        echo "   $idx) $nm (Developer mode -> Load unpacked / Reload)"
      fi
      idx=$((idx + 1))
    done
    echo "   A) Open ALL detected browsers"
    echo "   0) Skip opening browser"
    bchoice="$(prompt_read "  Browser choice [1]: " "1")"
    [[ "$bchoice" == "0" ]] && return 0
  fi

  local open_all=false
  [[ "$(echo "$bchoice" | tr '[:upper:]' '[:lower:]')" == "a" ]] && open_all=true
  IFS=',' read -ra picked <<< "$bchoice"
  for idx in "${!names[@]}"; do
    local num=$((idx + 1))
    local do_open=false
    if [[ "$open_all" == true ]]; then
      do_open=true
    else
      for p in "${picked[@]}"; do
        [[ "$(echo "$p" | tr -d '[:space:]')" == "$num" ]] && do_open=true
      done
    fi
    if [[ "$do_open" == true ]]; then
      echo "  Opening ${names[$idx]} (${urls[$idx]}) -> $dest_ext"
      eval "${cmds[$idx]} '${urls[$idx]}'" >/dev/null 2>&1 &
    fi
  done
  if [[ "$(uname -s)" == "Darwin" ]]; then
    open "$dest_ext" >/dev/null 2>&1 &
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$dest_ext" >/dev/null 2>&1 &
  fi
}

if [[ "$REMOVE" == false ]]; then
  for s in "${SELECTED_SERVERS[@]}"; do
    if [[ "$s" == "faber-browser" ]]; then
      install_browser_extension
      break
    fi
  done
fi
echo ""
