---
name: faber-focus
description: Entry point and router for Faber Focus (10 specialist skills) — Deep work & anti-overwhelm toolkit: task triage, time blocking, Pomodoro sprints, inbox zero, energy mapping, scope cutting, blocker unsticking, daily shutdown, meeting pruning, and context-switch recovery.
---

# Faber Focus Router (`faber-focus`)

> **Category:** Productivity · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
Deep work & anti-overwhelm toolkit: task triage, time blocking, Pomodoro sprints, inbox zero, energy mapping, scope cutting, blocker unsticking, daily shutdown, meeting pruning, and context-switch recovery.

- **Built for:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-task-triage` | Overwhelmed Task Triage & Priority Cutter | Turns an overwhelming 20-item to-do dump into a ruthless 4-bucket action plan (Do Now / Schedule / Delegate / Drop) in minutes. |
| `faber-time-block` | Realistic Calendar Time-Block Architect | Builds a realistic, buffer-protected daily or weekly time-block schedule around fixed meetings, peak energy, and transition breaks. |
| `faber-pomo-plan` | Structured Sprint & Pomodoro Execution Plan | Breaks intimidating or procrastination-heavy tasks into timed focus sprints (25/5 or 50/10) with exact per-sprint deliverables. |
| `faber-inbox-zero` | Fast Inbox Zero & Message Triage Playbook | Clears backlogged email, Slack, or chat inboxes fast using 4-decision triage, bulk search queries, and 2-sentence reply templates. |
| `faber-energy-map` | Personal Energy & Chronotype Task Matcher | Maps your daily high, medium, and low energy windows to the right task types so hard work happens at peak focus and admin fits troughs. |
| `faber-scope-cut` | Ruthless Scope Cutter & MVP Shipping Plan | Trims bloated project, thesis, or feature scopes down to a shippable Minimum Viable Version that hits the real deadline. |
| `faber-blocker-fix` | Stuck-Task & Procrastination Blocker Unsticker | Diagnoses the real reason you're stuck (ambiguity, fear, missing info, dependency, fatigue) and prescribes a 5-minute unblock move. |
| `faber-daily-shutdown` | 5-Minute Daily Shutdown & Tomorrow Launchpad | Closes open mental loops at the end of the workday, logs real progress, and queues tomorrow's exact first action. |
| `faber-meeting-cut` | Meeting Audit, Async Replacement & Decline Script Builder | Audits recurring calendars to cut status-only meetings, replace them with async updates, and write polite decline/shorten messages. |
| `faber-context-switch` | Context-Switch Checkpoint & Fast Re-Entry Protocol | Captures a 30-second working-memory snapshot before an interruption and builds a fast re-entry ritual to cut recovery lag. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-focus` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber Focus task do you need?
1. `faber-task-triage` — Overwhelmed Task Triage & Priority Cutter
2. `faber-time-block` — Realistic Calendar Time-Block Architect
3. `faber-pomo-plan` — Structured Sprint & Pomodoro Execution Plan
4. `faber-inbox-zero` — Fast Inbox Zero & Message Triage Playbook
5. `faber-energy-map` — Personal Energy & Chronotype Task Matcher
6. `faber-scope-cut` — Ruthless Scope Cutter & MVP Shipping Plan
7. `faber-blocker-fix` — Stuck-Task & Procrastination Blocker Unsticker
8. `faber-daily-shutdown` — 5-Minute Daily Shutdown & Tomorrow Launchpad
9. `faber-meeting-cut` — Meeting Audit, Async Replacement & Decline Script Builder
10. `faber-context-switch` — Context-Switch Checkpoint & Fast Re-Entry Protocol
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
- `/faber-focus` — *"Help me choose the right Faber Focus workflow. Ask me quick interactive questions first."*
- `/faber-task-triage` — *"Run overwhelmed task triage & priority cutter with a dry-run preview first."*
- `/faber-context-switch` — *"Design context-switch checkpoint & fast re-entry protocol using verified standards."*
