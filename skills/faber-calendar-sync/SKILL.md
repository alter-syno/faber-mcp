---
name: faber-calendar-sync
description: Unifies work, personal, and client calendars cleanly without leaking private event titles or causing double bookings. Part of Faber Automate (Productivity).
---

# Multi-Calendar Sync, Booking Link & Double-Book Prevention (`faber-calendar-sync`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Unifies work, personal, and client calendars cleanly without leaking private event titles or causing double bookings.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Multi-Calendar Sync, Booking Link & Double-Book Prevention:
1. Calendars to connect (Google Calendar / Outlook / Apple iCloud): ____
2. Booking tool (Cal.com / Calendly / Google Appointment Schedules / none): ____
3. Privacy rule (show 'Busy' only vs full titles across calendars): ____
4. Minimum notice, buffer time, and daily meeting cap: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Calendars to connect (Google Calendar / Outlook / Apple iCloud) | Required before finalizing | Ask once if missing |
| 2 | Booking tool (Cal.com / Calendly / Google Appointment Schedules / none) | Required before finalizing | Ask once if missing |
| 3 | Privacy rule (show 'Busy' only vs full titles across calendars) | Required before finalizing | Ask once if missing |
| 4 | Minimum notice, buffer time, and daily meeting cap | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Busy-Only Mirroring** | Mirror personal events to work calendar as **`Busy`** (no private medical/personal details exposed) | Verify online / official docs when version-sensitive |
| **Booking Buffers** | Set **15-min before/after buffers**, **≥4–12 hr minimum notice**, and a **max daily booking cap** (e.g. 3/day) | Verify online / official docs when version-sensitive |
| **Timezone Lock** | Always pass explicit IANA timezone in booking tools and verify DST transitions | Verify online / official docs when version-sensitive |
| **Loop-Free Sync** | Sync one-way or use a tool with built-in loop detection so events don't duplicate infinitely | Verify online / official docs when version-sensitive |
| **Conflict Check** | Ensure booking tool checks ALL active calendars (work + personal) for busy slots | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Publishing personal medical or family event titles onto a shared company calendar.
2. **Avoid:** Connecting only the work calendar to Calendly/Cal.com and getting booked over personal appointments.
3. **Avoid:** Allowing 15-minute notice bookings that ambush your deep-work block.
4. **Avoid:** Creating bidirectional Zapier calendar syncs that spawn 50 duplicate 'Busy' blocks.

## 7. Pre-Answer Action Checklist

- [ ] Verify privacy masking ('Busy' only) across work/personal boundaries.
- [ ] Check all calendars are included in conflict detection.
- [ ] Set buffers, minimum notice, and daily booking caps.
- [ ] Prevent sync loops with one-way or deduplicated sync.
- [ ] Verify timezone & DST settings.

## 8. Compact Output Template

```markdown
### Multi-Calendar Sync, Booking Link & Double-Book Prevention — Summary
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
- `/faber-calendar-sync` — *"Help me with multi-calendar sync, booking link & double-book prevention. Ask me the quick interactive questions first."*
- `/faber-calendar-sync` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-calendar-sync` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
