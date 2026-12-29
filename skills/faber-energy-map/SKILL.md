---
name: faber-energy-map
description: Maps your daily high, medium, and low energy windows to the right task types so hard work happens at peak focus and admin fits troughs. Part of Faber Focus (Productivity).
---

# Personal Energy & Chronotype Task Matcher (`faber-energy-map`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Maps your daily high, medium, and low energy windows to the right task types so hard work happens at peak focus and admin fits troughs.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Personal Energy & Chronotype Task Matcher:
1. Wake time, sleep time, and typical energy dip (e.g. post-lunch 2 PM): ____
2. Peak mental clarity window(s): ____
3. Main task categories (deep coding/writing, meetings, admin, learning): ____
4. Fixed constraints (work hours, classes, family): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Wake time, sleep time, and typical energy dip (e.g. post-lunch 2 PM) | Required before finalizing | Ask once if missing |
| 2 | Peak mental clarity window(s) | Required before finalizing | Ask once if missing |
| 3 | Main task categories (deep coding/writing, meetings, admin, learning) | Required before finalizing | Ask once if missing |
| 4 | Fixed constraints (work hours, classes, family) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **3 Energy Tiers** | **Peak** = creative/analytical deep work; **Medium** = collaboration/meetings/reviews; **Low** = routine admin/formatting/errands | Verify online / official docs when version-sensitive |
| **Trough Protection** | Never schedule high-stakes decisions or complex debugging during your known afternoon/late-night crash | Verify online / official docs when version-sensitive |
| **Caffeine Cutoff** | Note general sleep-hygiene rule: avoid late caffeine within ~8–10 hours of bedtime if sleep is impacted (non-medical) | Verify online / official docs when version-sensitive |
| **1-Week Log** | If energy pattern is unknown, log 1–5 energy scores every 2 hours for 5 days before locking permanent blocks | Verify online / official docs when version-sensitive |
| **Recovery Anchors** | Pair intense focus blocks with brief daylight/walk/hydration resets | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Wasting your best 2 morning hours on email and Slack replies.
2. **Avoid:** Copying someone else's '5 AM miracle routine' when your natural chronotype peaks at 10 AM or 9 PM.
3. **Avoid:** Trying to willpower through a biological trough instead of shifting low-cognitive tasks there.
4. **Avoid:** Treating fatigue from sleep debt as a 'motivation problem'.

## 7. Pre-Answer Action Checklist

- [ ] Map all user task types explicitly to Peak / Medium / Low windows.
- [ ] Respect fixed work/class/family constraints.
- [ ] Avoid medical claims; stick to practical scheduling ergonomics.
- [ ] Deliver a clear hourly Energy-to-Task matrix.
- [ ] Include a quick 5-day calibration check if pattern is uncertain.

## 8. Compact Output Template

```markdown
### Personal Energy & Chronotype Task Matcher — Summary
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
- `/faber-energy-map` — *"Help me with personal energy & chronotype task matcher. Ask me the quick interactive questions first."*
- `/faber-energy-map` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-energy-map` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
