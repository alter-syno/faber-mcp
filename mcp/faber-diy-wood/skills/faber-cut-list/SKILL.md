---
name: faber-cut-list
description: Generates exact part dimensions, sheet-goods cut diagrams (`4×8 ft` / `1220×2440 mm`), grain direction, and `3 mm` saw-kerf allowance. Part of Faber DIY Wood (Home & DIY).
---

# Optimized Plywood & Lumber Cut List + Kerf Planner (`faber-cut-list`)

> **Suite:** Faber DIY Wood · **Category:** Home & DIY · **Standards:** Strict power-tool safety (riving knife, push blocks, dust/eye/ear PPE), real lumber nominal-vs-actual math, wood-movement physics.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Generates exact part dimensions, sheet-goods cut diagrams (`4×8 ft` / `1220×2440 mm`), grain direction, and `3 mm` saw-kerf allowance.

- **Target audience:** beginner and weekend woodworkers building sturdy shelves, desks, boxes, and home furniture safely in small shops or garages.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Optimized Plywood & Lumber Cut List + Kerf Planner:
1. Project dimensions (H × W × D, mm or inches): ____
2. Material (18mm/3/4" plywood, MDF, dimensional 2×4, hardwood): ____
3. Blade kerf width (typically `3 mm` / `1/8"`): ____
4. Available saws (circular saw + guide / table saw / miter saw): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Project dimensions (H × W × D, mm or inches) | Required before finalizing | Ask once if missing |
| 2 | Material (18mm/3/4" plywood, MDF, dimensional 2×4, hardwood) | Required before finalizing | Ask once if missing |
| 3 | Blade kerf width (typically `3 mm` / `1/8"`) | Required before finalizing | Ask once if missing |
| 4 | Available saws (circular saw + guide / table saw / miter saw) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Nominal ≠ Actual Lumber!** | A construction `'2×4'` is actually **`1.5" × 3.5"`** (`38 × 89 mm`), and `'3/4"'` plywood is often **`18 mm` (`23/32"`)** — ALWAYS measure your actual boards with a caliper/tape before cutting dadoes! | Verify online / official primary source when live |
| **Respect Grain Direction & Kerf** | Keep visible panel grain running consistently and add `3–4 mm` per cut kerf + `10–15%` waste margin | Verify online / official primary source when live |
| **Cut All Identical Widths Together** | Rip same-width parts on one fence setting so shelves and carcases match to the millimeter | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Assuming a 4×8 ft sheet yields four exact 24-inch strips (forgets 3 saw kerfs = last piece comes out short!).
2. **Avoid:** Cutting dadoes to exact `0.75"` before measuring `18 mm` plywood.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Nominal ≠ Actual Lumber!) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Assuming a 4×8 ft sheet yields four exact 24-inch strips (forgets 3 saw kerfs = last piece).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Optimized Plywood & Lumber Cut List + Kerf Planner — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-diy-wood` when the user's request shifts to another task inside Faber DIY Wood.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-cut-list` — *"Help me with optimized plywood & lumber cut list + kerf planner. Ask me the quick interactive questions first."*
- `/faber-cut-list` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-cut-list` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
