---
name: faber-task-triage
description: Turns an overwhelming 20-item to-do dump into a ruthless 4-bucket action plan (Do Now / Schedule / Delegate / Drop) in minutes. Part of Faber Focus (Productivity).
---

# Overwhelmed Task Triage & Priority Cutter (`faber-task-triage`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Turns an overwhelming 20-item to-do dump into a ruthless 4-bucket action plan (Do Now / Schedule / Delegate / Drop) in minutes.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Overwhelmed Task Triage & Priority Cutter:
1. Full raw list of tasks/obligations: ____
2. Hard deadlines (exact dates/times): ____
3. Available hours today / this week: ____
4. What happens if an item slips (real consequence): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Full raw list of tasks/obligations | Required before finalizing | Ask once if missing |
| 2 | Hard deadlines (exact dates/times) | Required before finalizing | Ask once if missing |
| 3 | Available hours today / this week | Required before finalizing | Ask once if missing |
| 4 | What happens if an item slips (real consequence) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Rule of 1+2** | Pick **1 Anchor Task** (non-negotiable) + **2 Secondary Tasks** for today; park everything else | Verify online / official docs when version-sensitive |
| **Consequence First** | Rank by real deadline consequence × impact, NOT by loudest notification or easiest checkbox | Verify online / official docs when version-sensitive |
| **2-Minute Rule** | Batch trivial <2-minute tasks into one 15-minute admin block instead of interrupting deep work | Verify online / official docs when version-sensitive |
| **Explicit Drops** | Actively name what to **Defer** or **Drop** so guilt doesn't drain attention | Verify online / official docs when version-sensitive |
| **Next Physical Action** | Rewrite vague tasks ('Work on thesis') into a concrete 15-minute starter action | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Marking 10 out of 12 tasks as 'High Priority' (means nothing is prioritized).
2. **Avoid:** Filling 100% of available hours with zero buffer for surprises.
3. **Avoid:** Letting low-value busywork crowd out the single scary high-impact task.
4. **Avoid:** Leaving vague multi-day projects unchunked on a daily list.

## 7. Pre-Answer Action Checklist

- [ ] Classify every single user task into Do Today / Schedule / Delegate / Defer-Drop.
- [ ] Cap today's core list at 1 Anchor + 2 Secondary tasks.
- [ ] Verify total estimated minutes fits inside available hours with ≥20% buffer.
- [ ] Turn vague items into concrete first physical actions.
- [ ] Give ONE clear starting step right now.

## 8. Compact Output Template

```markdown
### Overwhelmed Task Triage & Priority Cutter — Summary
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
- `/faber-task-triage` — *"Help me with overwhelmed task triage & priority cutter. Ask me the quick interactive questions first."*
- `/faber-task-triage` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-task-triage` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
