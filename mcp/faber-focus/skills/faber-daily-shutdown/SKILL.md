---
name: faber-daily-shutdown
description: Closes open mental loops at the end of the workday, logs real progress, and queues tomorrow's exact first action. Part of Faber Focus (Productivity).
---

# 5-Minute Daily Shutdown & Tomorrow Launchpad (`faber-daily-shutdown`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Closes open mental loops at the end of the workday, logs real progress, and queues tomorrow's exact first action.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for 5-Minute Daily Shutdown & Tomorrow Launchpad:
1. What you got done today: ____
2. Open tasks or half-finished work left on your desk/editor: ____
3. Any messages/commitments still waiting on you: ____
4. Tomorrow's first fixed event or priority: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | What you got done today | Required before finalizing | Ask once if missing |
| 2 | Open tasks or half-finished work left on your desk/editor | Required before finalizing | Ask once if missing |
| 3 | Any messages/commitments still waiting on you | Required before finalizing | Ask once if missing |
| 4 | Tomorrow's first fixed event or priority | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Zeigarnik Closure** | Write down every unfinished item + its exact resume point so your brain stops rehearsing it overnight | Verify online / official docs when version-sensitive |
| **Tomorrow's #1** | Pick ONE concrete first task for tomorrow morning so you start with zero decision fatigue | Verify online / official docs when version-sensitive |
| **Clean Workspace Check** | Commit/stash WIP code, close unrelated tabs, and clear today's scratchpad | Verify online / official docs when version-sensitive |
| **5-Minute Cap** | Strictly 5 checklist steps — fast enough to run every single day | Verify online / official docs when version-sensitive |
| **Progress Log** | Record 2–3 real completed wins (even small ones) to feed Friday's weekly review | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Closing the laptop mid-bug without writing down the exact file/line/hypothesis to resume.
2. **Avoid:** Creating a 15-item wish list for tomorrow instead of 1 clear launch task.
3. **Avoid:** Skipping WIP commit/backup and losing half a day's work.
4. **Avoid:** Turning shutdown into a stressful late-night planning spiral.

## 7. Pre-Answer Action Checklist

- [ ] Log concrete wins from today.
- [ ] Capture exact resume pointers for any unfinished work.
- [ ] Lock ONE clear first action for tomorrow morning.
- [ ] Include a quick 3-item close-out check (commit/save, calendar glance, close tabs).
- [ ] Keep output short and calming.

## 8. Compact Output Template

```markdown
### 5-Minute Daily Shutdown & Tomorrow Launchpad — Summary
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
- `/faber-daily-shutdown` — *"Help me with 5-minute daily shutdown & tomorrow launchpad. Ask me the quick interactive questions first."*
- `/faber-daily-shutdown` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-daily-shutdown` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
