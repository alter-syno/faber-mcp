---
name: faber-inbox-zero
description: Clears backlogged email, Slack, or chat inboxes fast using 4-decision triage, bulk search queries, and 2-sentence reply templates. Part of Faber Focus (Productivity).
---

# Fast Inbox Zero & Message Triage Playbook (`faber-inbox-zero`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Clears backlogged email, Slack, or chat inboxes fast using 4-decision triage, bulk search queries, and 2-sentence reply templates.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Fast Inbox Zero & Message Triage Playbook:
1. Platform (Gmail / Outlook / Slack / Discord / Messenger): ____
2. Approximate unread backlog size: ____
3. High-priority senders/topics (boss, clients, school, billing): ____
4. Time budget for this cleanup session (e.g. 20 / 45 min): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Platform (Gmail / Outlook / Slack / Discord / Messenger) | Required before finalizing | Ask once if missing |
| 2 | Approximate unread backlog size | Required before finalizing | Ask once if missing |
| 3 | High-priority senders/topics (boss, clients, school, billing) | Required before finalizing | Ask once if missing |
| 4 | Time budget for this cleanup session (e.g. 20 / 45 min) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **4-Decision Triage** | Touch each thread once: **Archive/Delete**, **Reply (<2 min)**, **Action/Snooze**, or **Waiting-For** | Verify online / official docs when version-sensitive |
| **Bulk Sweep First** | Use platform search operators (`older_than:30d category:promotions`, `unsubscribe`) to clear 60–80% in 3 minutes | Verify online / official docs when version-sensitive |
| **Email Bankruptcy Cutoff** | If backlog >500 unread, archive everything older than 14–30 days into `_Old_Archive` and triage only recent items | Verify online / official docs when version-sensitive |
| **3-Folder Max** | Only keep `Action`, `Waiting`, and `Archive` — rely on search instead of 40 topic folders | Verify online / official docs when version-sensitive |
| **2-Window Rule** | Check inbox at 2–3 scheduled times/day instead of leaving notifications open all day | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Reading emails 4 times without deciding and leaving them 'marked unread' as a broken to-do list.
2. **Avoid:** Trying to manually read 3,000 promotional emails one by one.
3. **Avoid:** Deleting receipts, legal notices, or tax invoices instead of archiving them.
4. **Avoid:** Leaving desktop toast notifications enabled during deep work.

## 7. Pre-Answer Action Checklist

- [ ] Provide exact safe search/filter queries for the user's platform.
- [ ] Protect receipts, legal, billing, and VIP senders from bulk sweeps.
- [ ] Give a step-by-step timed plan fitting the user's session budget.
- [ ] Include 3–5 ultra-short reply templates for common pending threads.
- [ ] Set up 2–3 recurring filters so clutter doesn't return next week.

## 8. Compact Output Template

```markdown
### Fast Inbox Zero & Message Triage Playbook — Summary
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
- **Related suite router:** Return to `faber-focus` when the user's request shifts to another task inside Faber Focus.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-inbox-zero` — *"Help me with fast inbox zero & message triage playbook. Ask me the quick interactive questions first."*
- `/faber-inbox-zero` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-inbox-zero` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
