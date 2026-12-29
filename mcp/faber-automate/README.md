# Faber Automate (`faber-automate`)

> **Productivity Suite · 11 Skills** (1 router + 10 specialists)
> No-code & workflow automation architecture: Zapier/Make, n8n, Sheets Apps Script, email rules, form pipelines, webhook contracts, 3-2-1 backups, calendar sync, Notion databases, and prompt chains.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-automate`](./skills/faber-automate/SKILL.md) | Faber Automate Router | Entry point that routes to the matching specialist skill |
| [`faber-zap-design`](./skills/faber-zap-design/SKILL.md) | Zapier & Make.com Workflow Architect & Task-Cost Optimizer | Designs reliable, idempotent Zapier/Make automations with early filters, error handlers, and minimal task/operation burn. |
| [`faber-n8n-flow`](./skills/faber-n8n-flow/SKILL.md) | n8n Self-Hosted & Cloud Workflow Blueprint Designer | Architects clean, maintainable n8n node graphs with expression syntax, batching, retry/error workflows, and secure credential handling. |
| [`faber-sheet-auto`](./skills/faber-sheet-auto/SKILL.md) | Google Sheets Apps Script & Excel Automation Builder | Writes fast, batch-read/write Google Apps Script and Excel automation without hitting 6-minute execution timeouts or quota walls. |
| [`faber-email-rules`](./skills/faber-email-rules/SKILL.md) | Automated Email Filter, Label & Routing Rule Builder | Builds precision Gmail/Outlook filter rules to auto-label receipts, route urgent VIPs, mute noisy notifications, and keep inboxes clean automatically. |
| [`faber-form-pipe`](./skills/faber-form-pipe/SKILL.md) | Form-to-Database, Notification & Auto-Reply Pipeline | Connects web/Google/Tally/Typeform submissions to spreadsheets/DBs, Slack/Discord alerts, and clean confirmation emails without duplicates or spam. |
| [`faber-webhook-map`](./skills/faber-webhook-map/SKILL.md) | Webhook Contract, Signature Security & Retry Designer | Designs rock-solid webhook receivers and senders with HMAC-SHA256 verification, replay protection, fast 2xx ACKs, and dead-letter queues. |
| [`faber-backup-plan`](./skills/faber-backup-plan/SKILL.md) | 3-2-1 Automated Backup & Restore-Drill Planner | Builds practical, encrypted 3-2-1 backup plans for code, databases, photos, and personal files with scheduled restore tests. |
| [`faber-calendar-sync`](./skills/faber-calendar-sync/SKILL.md) | Multi-Calendar Sync, Booking Link & Double-Book Prevention | Unifies work, personal, and client calendars cleanly without leaking private event titles or causing double bookings. |
| [`faber-notion-db`](./skills/faber-notion-db/SKILL.md) | Notion & Airtable Relational Database Schema Architect | Designs clean, fast relational databases (Projects, Tasks, Clients, Content) with minimal properties, rollups, and filtered views. |
| [`faber-prompt-chain`](./skills/faber-prompt-chain/SKILL.md) | Multi-Step AI Prompt Chain & Structured Output Pipeline | Breaks fragile mega-prompts into reliable, verifiable multi-step prompt chains with strict JSON contracts, validation gates, and fallbacks. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-automate`)
- **Local Installer:** Select `faber-automate` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
