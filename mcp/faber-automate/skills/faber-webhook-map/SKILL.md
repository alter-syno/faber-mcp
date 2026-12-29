---
name: faber-webhook-map
description: Designs rock-solid webhook receivers and senders with HMAC-SHA256 verification, replay protection, fast 2xx ACKs, and dead-letter queues. Part of Faber Automate (Productivity).
---

# Webhook Contract, Signature Security & Retry Designer (`faber-webhook-map`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Designs rock-solid webhook receivers and senders with HMAC-SHA256 verification, replay protection, fast 2xx ACKs, and dead-letter queues.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Webhook Contract, Signature Security & Retry Designer:
1. Role (Receiving webhooks from Stripe/GitHub/etc. OR Sending webhooks): ____
2. Provider or custom payload shape: ____
3. Backend stack (Node / Bun / Python / Rust / Serverless): ____
4. Expected burst volume & retry needs: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Role (Receiving webhooks from Stripe/GitHub/etc. OR Sending webhooks) | Required before finalizing | Ask once if missing |
| 2 | Provider or custom payload shape | Required before finalizing | Ask once if missing |
| 3 | Backend stack (Node / Bun / Python / Rust / Serverless) | Required before finalizing | Ask once if missing |
| 4 | Expected burst volume & retry needs | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Fast 2xx ACK** | Verify signature + enqueue job + return `200/202` in **<2 seconds** — never run slow work synchronously inside the webhook handler | Verify online / official docs when version-sensitive |
| **Raw Body HMAC** | Verify `HMAC-SHA256` over the **exact raw request bytes** using constant-time compare (`crypto.timingSafeEqual`) | Verify online / official docs when version-sensitive |
| **Replay Guard** | Reject timestamps older than **5 minutes** and store processed `event_id` for idempotency | Verify online / official docs when version-sensitive |
| **Exponential Backoff** | For senders: retry 5xx/timeouts with jittered exponential backoff (e.g. 1m, 5m, 30m, 2h) and stop on 4xx (except 429) | Verify online / official docs when version-sensitive |
| **Dead-Letter Queue** | Persist exhausted events to a DLQ table with payload + error for manual replay | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Parsing JSON first and re-stringifying it before HMAC check (signature mismatch every time!).
2. **Avoid:** Doing 15 seconds of PDF generation/emailing inside the webhook handler, causing provider timeout + duplicate retries.
3. **Avoid:** Using `===` instead of timing-safe comparison for HMAC signatures.
4. **Avoid:** Processing the same `event.id` twice and double-charging or double-sending emails.

## 7. Pre-Answer Action Checklist

- [ ] Confirm raw-body HMAC verification with constant-time comparison.
- [ ] Include timestamp tolerance + `event_id` idempotency store.
- [ ] Ensure handler ACKs quickly and processes heavy work asynchronously.
- [ ] Define retry schedule + dead-letter replay strategy.
- [ ] Never log raw webhook secrets or full auth headers.

## 8. Compact Output Template

```markdown
### Webhook Contract, Signature Security & Retry Designer — Summary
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
- `/faber-webhook-map` — *"Help me with webhook contract, signature security & retry designer. Ask me the quick interactive questions first."*
- `/faber-webhook-map` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-webhook-map` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
