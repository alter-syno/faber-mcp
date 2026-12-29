---
name: faber-form-pipe
description: Connects web/Google/Tally/Typeform submissions to spreadsheets/DBs, Slack/Discord alerts, and clean confirmation emails without duplicates or spam. Part of Faber Automate (Productivity).
---

# Form-to-Database, Notification & Auto-Reply Pipeline (`faber-form-pipe`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Connects web/Google/Tally/Typeform submissions to spreadsheets/DBs, Slack/Discord alerts, and clean confirmation emails without duplicates or spam.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Form-to-Database, Notification & Auto-Reply Pipeline:
1. Form tool (Google Forms / Tally / Typeform / custom HTML form): ____
2. Destination(s) (Sheets / Notion / Supabase / CRM / Slack / Email): ____
3. Spam protection & validation needed: ____
4. Auto-reply confirmation email needed? (Yes / No): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Form tool (Google Forms / Tally / Typeform / custom HTML form) | Required before finalizing | Ask once if missing |
| 2 | Destination(s) (Sheets / Notion / Supabase / CRM / Slack / Email) | Required before finalizing | Ask once if missing |
| 3 | Spam protection & validation needed | Required before finalizing | Ask once if missing |
| 4 | Auto-reply confirmation email needed? (Yes / No) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Single Source of Truth** | Write submission to ONE canonical store (DB/Sheet) first with a unique `submission_id` before fanning out alerts | Verify online / official docs when version-sensitive |
| **Anti-Spam Gate** | Add honeypot / Cloudflare Turnstile / rate limit on public web forms before triggering paid actions or emails | Verify online / official docs when version-sensitive |
| **Schema Validation** | Validate required fields, email syntax, and max length before storing or emailing | Verify online / official docs when version-sensitive |
| **No PII in Public Channels** | Mask sensitive fields before posting notifications into shared Slack/Discord channels | Verify online / official docs when version-sensitive |
| **Clean Auto-Reply** | Keep confirmation emails plain, specific (reference submission ID/next step), and free of spam triggers | Verify online / official docs when version-sensitive |

## 5. Step-by-Step Execution Protocol

1. **Collect missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with optional free-text input.
2. **Fact-check online first** — verify any version-dependent CLI flag, platform quota, RFC rule, or standard before writing commands or claims.
3. **Screen safety & data-loss risks first** — surface destructive operations, secret-exposure risks, or irreversible steps before convenience optimizations.
4. **Apply exact baselines** — follow Section 4 standards strictly; show exact units, paths, formulas, and dry-run previews.
5. **Separate verified facts from assumptions** — label assumptions `[ESTIMATE]` and unverified external limits `[VERIFY]`.
6. **Deliver compact, usable output** — prefer tables, ready-to-paste templates, and dry-run commands over long narrative essays.
7. **Self-audit before replying** — run every item in Section 7 and verify zero generic AI filler.
8. **Offer one crisp next step** — ask what single item the user wants to execute, refine, or verify next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Sending an unauthenticated public form straight to an email/SMS action (instant spam-bot bill explosion).
2. **Avoid:** Triggering downstream actions on partial/empty test submissions.
3. **Avoid:** Dumping customer phone numbers/emails into a public Discord channel.
4. **Avoid:** Failing to log failed webhook deliveries so leads vanish silently.

## 7. Pre-Answer Action Checklist

- [ ] Verify spam protection & input validation before downstream actions.
- [ ] Establish one canonical store with unique submission ID.
- [ ] Mask sensitive PII in team chat alerts.
- [ ] Add failure fallback/retry so no submission is silently lost.
- [ ] Include end-to-end test submission checklist.

## 8. Compact Output Template

```markdown
### Form-to-Database, Notification & Auto-Reply Pipeline — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Risk Flags:** <None OR exact blocker>

### Action Plan / Table
| Item | Exact Value / Command / Rule | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification / dry-run step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Destructive or irreversible changes:** Always require an explicit dry-run preview and clear user confirmation before deleting, overwriting, or publishing.
- **Related suite router:** Return to `faber-automate` when the user's request shifts to another task inside Faber Automate.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-form-pipe` — *"Help me with form-to-database, notification & auto-reply pipeline. Ask me the quick interactive questions first."*
- `/faber-form-pipe` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-form-pipe` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
