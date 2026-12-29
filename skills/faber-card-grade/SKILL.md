---
name: faber-card-grade
description: Checks centering, corners, edges, and surface under angled light AND runs grading-fee vs graded-value ROI math before submitting. Part of Faber Vintage (Everyday).
---

# Trading-Card Pre-Grading Inspection & ROI Checker (`faber-card-grade`)

> **Suite:** Faber Vintage · **Category:** Everyday · **Standards:** Goldmine vinyl grading, PSA/BGS card-centering geometry, solid-wood vs veneer identification, honest market-comp verification (`[VERIFY]`).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Checks centering, corners, edges, and surface under angled light AND runs grading-fee vs graded-value ROI math before submitting.

- **Target audience:** thrifters, collectors, restorers, and vintage buyers inspecting quality, grading condition, and preserving classic gear without getting burned.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Trading-Card Pre-Grading Inspection & ROI Checker:
1. Card game/sport, exact card name/set, and raw market value: ____
2. Observed flaws (whitening, print lines, centering off, surface scratches): ____
3. Grading company & fee tier (`[VERIFY]` current PSA/BGS/CGC fees): ____
4. Goal (personal collection / resell): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Card game/sport, exact card name/set, and raw market value | Required before finalizing | Ask once if missing |
| 2 | Observed flaws (whitening, print lines, centering off, surface scratches) | Required before finalizing | Ask once if missing |
| 3 | Grading company & fee tier (`[VERIFY]` current PSA/BGS/CGC fees) | Required before finalizing | Ask once if missing |
| 4 | Goal (personal collection / resell) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **ROI Math First** | Only grade for resale if `Expected Grade Sold Comp - (Raw Value + Grading Fee + Shipping + Seller Fees) > clear margin` | Verify online / official primary source when live |
| **4-Axis Pre-Check** | Inspect under bright raking LED light + microfiber-clean surface: **Centering** (front & back), **4 Corners**, **4 Edges**, **Surface dimples/print lines** | Verify online / official primary source when live |
| **Honest Grade Cap** | Any visible crease/dent caps most cards around `5–6` regardless of how sharp the corners look | Verify online / official primary source when live |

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

1. **Avoid:** Paying $25+ to grade a $4 modern card expecting a guaranteed '10'.
2. **Avoid:** Shipping cards loose in a top-loader without a penny sleeve (scratches foil surfaces).

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (ROI Math First) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Paying $25+ to grade a $4 modern card expecting a guaranteed '10').
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Trading-Card Pre-Grading Inspection & ROI Checker — Summary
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
- **Related suite router:** Return to `faber-vintage` when the user's request shifts to another task inside Faber Vintage.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-card-grade` — *"Help me with trading-card pre-grading inspection & roi checker. Ask me the quick interactive questions first."*
- `/faber-card-grade` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-card-grade` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
