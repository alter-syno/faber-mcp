---
name: faber-pomo-plan
description: Breaks intimidating or procrastination-heavy tasks into timed focus sprints (25/5 or 50/10) with exact per-sprint deliverables. Part of Faber Focus (Productivity).
---

# Structured Sprint & Pomodoro Execution Plan (`faber-pomo-plan`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Breaks intimidating or procrastination-heavy tasks into timed focus sprints (25/5 or 50/10) with exact per-sprint deliverables.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Structured Sprint & Pomodoro Execution Plan:
1. Task or project you are avoiding or need to finish: ____
2. Total time available right now (e.g. 1 hr, 3 hrs): ____
3. Preferred rhythm (25/5 classic / 50/10 deep / 15-min starter): ____
4. Main distraction trigger (phone / tabs / perfectionism / unclear start): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Task or project you are avoiding or need to finish | Required before finalizing | Ask once if missing |
| 2 | Total time available right now (e.g. 1 hr, 3 hrs) | Required before finalizing | Ask once if missing |
| 3 | Preferred rhythm (25/5 classic / 50/10 deep / 15-min starter) | Required before finalizing | Ask once if missing |
| 4 | Main distraction trigger (phone / tabs / perfectionism / unclear start) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Deliverable Per Sprint** | Every sprint has ONE verifiable micro-output (e.g. 'Write 3 test cases', 'Draft intro paragraph') | Verify online / official docs when version-sensitive |
| **Ignition Sprint** | If procrastinating hard, make Sprint 1 a tiny **10–15 minute** zero-perfectionism starter | Verify online / official docs when version-sensitive |
| **Real Rest Breaks** | Breaks mean away from feeds/short-form video (stand, hydrate, look far away) so dopamine doesn't hijack return | Verify online / official docs when version-sensitive |
| **Distraction Parking Lot** | Keep a 1-line capture scratchpad beside you to dump intrusive thoughts without switching tabs | Verify online / official docs when version-sensitive |
| **Long Break** | Take a 15–30 minute recharge after 3–4 cycles | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Starting a 25-minute timer with a vague goal ('Study chapter 4') and scrolling for 10 minutes.
2. **Avoid:** Checking TikTok/Reels/X during a 5-minute break and losing 45 minutes.
3. **Avoid:** Forcing 25-minute hard stops mid-flow on deep coding when 50/10 fits better.
4. **Avoid:** Planning 10 consecutive sprints with zero realistic meal/rest break.

## 7. Pre-Answer Action Checklist

- [ ] Assign a concrete, verifiable micro-deliverable to every sprint.
- [ ] Match sprint length (15/25/50 min) to task depth and resistance level.
- [ ] Include a specific countermeasure for the user's stated distraction.
- [ ] Fit total sprints + breaks strictly inside available time.
- [ ] End with a 2-minute wrap-up check.

## 8. Compact Output Template

```markdown
### Structured Sprint & Pomodoro Execution Plan — Summary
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
- `/faber-pomo-plan` — *"Help me with structured sprint & pomodoro execution plan. Ask me the quick interactive questions first."*
- `/faber-pomo-plan` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pomo-plan` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
