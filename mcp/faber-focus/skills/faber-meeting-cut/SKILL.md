---
name: faber-meeting-cut
description: Audits recurring calendars to cut status-only meetings, replace them with async updates, and write polite decline/shorten messages. Part of Faber Focus (Productivity).
---

# Meeting Audit, Async Replacement & Decline Script Builder (`faber-meeting-cut`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Audits recurring calendars to cut status-only meetings, replace them with async updates, and write polite decline/shorten messages.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Meeting Audit, Async Replacement & Decline Script Builder:
1. List of recurring or upcoming meetings (title, length, frequency, attendees): ____
2. Your role (organizer / required / optional): ____
3. Target hours per week to reclaim: ____
4. Team culture (formal / startup / remote async): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | List of recurring or upcoming meetings (title, length, frequency, attendees) | Required before finalizing | Ask once if missing |
| 2 | Your role (organizer / required / optional) | Required before finalizing | Ask once if missing |
| 3 | Target hours per week to reclaim | Required before finalizing | Ask once if missing |
| 4 | Team culture (formal / startup / remote async) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Keep / Shorten / Async / Decline** | Keep decision/conflict meetings; move pure status updates to a 5-bullet async doc | Verify online / official docs when version-sensitive |
| **Default 25/50 Min** | Trim 30→25 min and 60→50 min to protect transition breaks | Verify online / official docs when version-sensitive |
| **No Agenda = No Meeting** | Require a 3-bullet agenda + explicit decision needed 2 hours before start | Verify online / official docs when version-sensitive |
| **Cost Visibility** | Estimate `Attendees × Hours` person-hours per month to make bloat concrete | Verify online / official docs when version-sensitive |
| **Polite Scripts** | Provide ready-to-send 2–3 sentence messages that propose an async alternative without sounding defensive | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Recommending bluntly declining a boss/client meeting without offering an async update or compromise.
2. **Avoid:** Cutting high-value alignment/design sessions while keeping pointless weekly status readouts.
3. **Avoid:** Forgetting to specify what replaces a cancelled meeting (e.g. Friday Slack thread).
4. **Avoid:** Writing passive-aggressive decline messages.

## 7. Pre-Answer Action Checklist

- [ ] Calculate weekly/monthly person-hours saved honestly.
- [ ] Assign each meeting: Keep, Shorten, Convert to Async, or Decline.
- [ ] Provide a concrete async template for converted status meetings.
- [ ] Include polite, tone-matched messages ready to copy-paste.
- [ ] Respect user's role and org hierarchy.

## 8. Compact Output Template

```markdown
### Meeting Audit, Async Replacement & Decline Script Builder — Summary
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
- `/faber-meeting-cut` — *"Help me with meeting audit, async replacement & decline script builder. Ask me the quick interactive questions first."*
- `/faber-meeting-cut` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-meeting-cut` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
