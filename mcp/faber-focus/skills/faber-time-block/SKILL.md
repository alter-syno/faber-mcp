---
name: faber-time-block
description: Builds a realistic, buffer-protected daily or weekly time-block schedule around fixed meetings, peak energy, and transition breaks. Part of Faber Focus (Productivity).
---

# Realistic Calendar Time-Block Architect (`faber-time-block`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Builds a realistic, buffer-protected daily or weekly time-block schedule around fixed meetings, peak energy, and transition breaks.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Realistic Calendar Time-Block Architect:
1. Workday start/end times & fixed meetings/classes: ____
2. Top 2–3 deep-work tasks + estimated duration: ____
3. Peak focus window (morning / afternoon / late night): ____
4. Mandatory breaks (meals, commute, exercise): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Workday start/end times & fixed meetings/classes | Required before finalizing | Ask once if missing |
| 2 | Top 2–3 deep-work tasks + estimated duration | Required before finalizing | Ask once if missing |
| 3 | Peak focus window (morning / afternoon / late night) | Required before finalizing | Ask once if missing |
| 4 | Mandatory breaks (meals, commute, exercise) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Deep-Work Block** | Protect **90–120 minute** uninterrupted blocks for cognitively hard tasks during peak energy | Verify online / official docs when version-sensitive |
| **Buffer Rule** | Insert **15-minute** transition/overflow buffers between major blocks (never back-to-back 8-hour Tetris) | Verify online / official docs when version-sensitive |
| **Admin Batch** | Group Slack, email, and small errands into 1–2 fixed 30-minute windows | Verify online / official docs when version-sensitive |
| **Realistic Cap** | Most humans sustain **3–4 hours** of true deep work per day — don't schedule 8 hours of it | Verify online / official docs when version-sensitive |
| **Fallback Plan** | Include a 1-line 'if a block gets blown up' re-anchor rule | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Scheduling 7 consecutive hours of 'Deep Coding' with zero lunch, email, or transition buffer.
2. **Avoid:** Putting deep creative work in a 25-minute gap between two meetings.
3. **Avoid:** Ignoring commute, prep, or recovery time.
4. **Avoid:** Making the schedule so rigid that one 10-minute delay ruins the whole day.

## 7. Pre-Answer Action Checklist

- [ ] Verify zero overlaps with fixed meetings/classes.
- [ ] Place hardest task inside the user's peak energy window.
- [ ] Include meal breaks and ≥15-minute transition buffers.
- [ ] Cap deep work at a sustainable 3–4.5 hours/day.
- [ ] Output a clean chronological schedule table.

## 8. Compact Output Template

```markdown
### Realistic Calendar Time-Block Architect — Summary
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
- `/faber-time-block` — *"Help me with realistic calendar time-block architect. Ask me the quick interactive questions first."*
- `/faber-time-block` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-time-block` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
