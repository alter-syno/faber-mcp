---
name: faber-n8n-flow
description: Architects clean, maintainable n8n node graphs with expression syntax, batching, retry/error workflows, and secure credential handling. Part of Faber Automate (Productivity).
---

# n8n Self-Hosted & Cloud Workflow Blueprint Designer (`faber-n8n-flow`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Architects clean, maintainable n8n node graphs with expression syntax, batching, retry/error workflows, and secure credential handling.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for n8n Self-Hosted & Cloud Workflow Blueprint Designer:
1. Hosting (n8n Cloud / self-hosted Docker / Render / VPS): ____
2. Trigger & target services (Webhook / Cron / Postgres / HTTP / AI): ____
3. Data volume & rate limits: ____
4. Error workflow & logging needs: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Hosting (n8n Cloud / self-hosted Docker / Render / VPS) | Required before finalizing | Ask once if missing |
| 2 | Trigger & target services (Webhook / Cron / Postgres / HTTP / AI) | Required before finalizing | Ask once if missing |
| 3 | Data volume & rate limits | Required before finalizing | Ask once if missing |
| 4 | Error workflow & logging needs | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Item Looping** | Remember n8n nodes execute once per item — use `Split In Batches` + `Wait` for rate-limited APIs | Verify online / official docs when version-sensitive |
| **Expression Hygiene** | Use `$json.field` and `$('Node Name').item.json.field`; guard optional paths with `??` | Verify online / official docs when version-sensitive |
| **Error Trigger Workflow** | Attach a dedicated `Error Trigger` workflow to alert on failed executions with execution URL | Verify online / official docs when version-sensitive |
| **Webhook Auth** | Always protect Webhook nodes with Header Auth / Basic Auth / HMAC verification in production | Verify online / official docs when version-sensitive |
| **Execution Pruning** | Enable `EXECUTIONS_DATA_PRUNE=true` on self-hosted n8n so SQLite/Postgres doesn't fill disk | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Leaving self-hosted n8n webhooks completely unauthenticated on the public internet.
2. **Avoid:** Firing 500 concurrent HTTP requests without `Split In Batches` and getting HTTP 429 banned.
3. **Avoid:** Forgetting to set `N8N_ENCRYPTION_KEY` consistently across container restarts (breaks saved credentials!).
4. **Avoid:** Letting execution logs grow unbounded until the VPS disk hits 100%.

## 7. Pre-Answer Action Checklist

- [ ] Verify webhook authentication and credential storage (never hardcoded).
- [ ] Add batching + retry/backoff for external API calls.
- [ ] Attach an Error Trigger workflow for failure visibility.
- [ ] Include exact n8n expressions (`$json...`) with null-safe fallbacks.
- [ ] Flag self-hosted `N8N_ENCRYPTION_KEY` & pruning settings if self-hosting.

## 8. Compact Output Template

```markdown
### n8n Self-Hosted & Cloud Workflow Blueprint Designer — Summary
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
- `/faber-n8n-flow` — *"Help me with n8n self-hosted & cloud workflow blueprint designer. Ask me the quick interactive questions first."*
- `/faber-n8n-flow` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-n8n-flow` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
