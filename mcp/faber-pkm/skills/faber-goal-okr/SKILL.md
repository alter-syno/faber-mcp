---
name: faber-goal-okr
description: Translates ambitious goals into crisp Objectives, quantifiable Key Results (with baselines & targets), and weekly leading indicators. Part of Faber PKM (Productivity).
---

# Measurable OKR & Quarterly Milestone Planner (`faber-goal-okr`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Translates ambitious goals into crisp Objectives, quantifiable Key Results (with baselines & targets), and weekly leading indicators.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Measurable OKR & Quarterly Milestone Planner:
1. Time horizon (Quarter / Semester / 6 Months / Year): ____
2. Main goal(s) or focus areas: ____
3. Current baseline metrics (where you are starting from): ____
4. Weekly hours available to invest: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Time horizon (Quarter / Semester / 6 Months / Year) | Required before finalizing | Ask once if missing |
| 2 | Main goal(s) or focus areas | Required before finalizing | Ask once if missing |
| 3 | Current baseline metrics (where you are starting from) | Required before finalizing | Ask once if missing |
| 4 | Weekly hours available to invest | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **3×3 Cap** | Maximum **3 Objectives** per quarter, **2–4 Key Results** per Objective | Verify online / official docs when version-sensitive |
| **Outcome Not Task** | Key Results measure verifiable outcomes (`From X to Y by Date`), NOT a to-do checklist | Verify online / official docs when version-sensitive |
| **Leading + Lagging** | Pair every lagging KR (result) with 1 controllable weekly leading indicator (habit/input) | Verify online / official docs when version-sensitive |
| **Baseline Required** | Every KR must state `Start: X -> Target: Y`; mark unknown baselines `[MEASURE FIRST]` | Verify online / official docs when version-sensitive |
| **Scoring Scale** | 0.0–1.0 scale where 0.7 = strong stretch success, 1.0 = committed target | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Writing tasks as Key Results ('Launch website' instead of measurable adoption/completion criteria).
2. **Avoid:** Setting 8 Objectives at once and diluting effort across all of them.
3. **Avoid:** Inventing arbitrary targets without knowing the starting baseline.
4. **Avoid:** Forgetting to schedule the weekly check-in cadence.

## 7. Pre-Answer Action Checklist

- [ ] Enforce ≤3 Objectives and 2–4 measurable Key Results each.
- [ ] Ensure every KR has `Baseline -> Target` + deadline.
- [ ] Pair each Objective with controllable weekly leading actions.
- [ ] Check feasibility against user's stated weekly hours.
- [ ] Flag any unmeasured baseline with `[MEASURE FIRST]`.

## 8. Compact Output Template

```markdown
### Measurable OKR & Quarterly Milestone Planner — Summary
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
- **Related suite router:** Return to `faber-pkm` when the user's request shifts to another task inside Faber PKM.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-goal-okr` — *"Help me with measurable okr & quarterly milestone planner. Ask me the quick interactive questions first."*
- `/faber-goal-okr` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-goal-okr` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
