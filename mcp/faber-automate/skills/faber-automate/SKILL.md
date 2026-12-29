---
name: faber-automate
description: Entry point and router for Faber Automate (10 specialist skills) — No-code & workflow automation architecture: Zapier/Make, n8n, Sheets Apps Script, email rules, form pipelines, webhook contracts, 3-2-1 backups, calendar sync, Notion databases, and prompt chains.
---

# Faber Automate Router (`faber-automate`)

> **Category:** Productivity · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
No-code & workflow automation architecture: Zapier/Make, n8n, Sheets Apps Script, email rules, form pipelines, webhook contracts, 3-2-1 backups, calendar sync, Notion databases, and prompt chains.

- **Built for:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-zap-design` | Zapier & Make.com Workflow Architect & Task-Cost Optimizer | Designs reliable, idempotent Zapier/Make automations with early filters, error handlers, and minimal task/operation burn. |
| `faber-n8n-flow` | n8n Self-Hosted & Cloud Workflow Blueprint Designer | Architects clean, maintainable n8n node graphs with expression syntax, batching, retry/error workflows, and secure credential handling. |
| `faber-sheet-auto` | Google Sheets Apps Script & Excel Automation Builder | Writes fast, batch-read/write Google Apps Script and Excel automation without hitting 6-minute execution timeouts or quota walls. |
| `faber-email-rules` | Automated Email Filter, Label & Routing Rule Builder | Builds precision Gmail/Outlook filter rules to auto-label receipts, route urgent VIPs, mute noisy notifications, and keep inboxes clean automatically. |
| `faber-form-pipe` | Form-to-Database, Notification & Auto-Reply Pipeline | Connects web/Google/Tally/Typeform submissions to spreadsheets/DBs, Slack/Discord alerts, and clean confirmation emails without duplicates or spam. |
| `faber-webhook-map` | Webhook Contract, Signature Security & Retry Designer | Designs rock-solid webhook receivers and senders with HMAC-SHA256 verification, replay protection, fast 2xx ACKs, and dead-letter queues. |
| `faber-backup-plan` | 3-2-1 Automated Backup & Restore-Drill Planner | Builds practical, encrypted 3-2-1 backup plans for code, databases, photos, and personal files with scheduled restore tests. |
| `faber-calendar-sync` | Multi-Calendar Sync, Booking Link & Double-Book Prevention | Unifies work, personal, and client calendars cleanly without leaking private event titles or causing double bookings. |
| `faber-notion-db` | Notion & Airtable Relational Database Schema Architect | Designs clean, fast relational databases (Projects, Tasks, Clients, Content) with minimal properties, rollups, and filtered views. |
| `faber-prompt-chain` | Multi-Step AI Prompt Chain & Structured Output Pipeline | Breaks fragile mega-prompts into reliable, verifiable multi-step prompt chains with strict JSON contracts, validation gates, and fallbacks. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-automate` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber Automate task do you need?
1. `faber-zap-design` — Zapier & Make.com Workflow Architect & Task-Cost Optimizer
2. `faber-n8n-flow` — n8n Self-Hosted & Cloud Workflow Blueprint Designer
3. `faber-sheet-auto` — Google Sheets Apps Script & Excel Automation Builder
4. `faber-email-rules` — Automated Email Filter, Label & Routing Rule Builder
5. `faber-form-pipe` — Form-to-Database, Notification & Auto-Reply Pipeline
6. `faber-webhook-map` — Webhook Contract, Signature Security & Retry Designer
7. `faber-backup-plan` — 3-2-1 Automated Backup & Restore-Drill Planner
8. `faber-calendar-sync` — Multi-Calendar Sync, Booking Link & Double-Book Prevention
9. `faber-notion-db` — Notion & Airtable Relational Database Schema Architect
10. `faber-prompt-chain` — Multi-Step AI Prompt Chain & Structured Output Pipeline
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-automate` — *"Help me choose the right Faber Automate workflow. Ask me quick interactive questions first."*
- `/faber-zap-design` — *"Run zapier & make.com workflow architect & task-cost optimizer with a dry-run preview first."*
- `/faber-prompt-chain` — *"Design multi-step ai prompt chain & structured output pipeline using verified standards."*
