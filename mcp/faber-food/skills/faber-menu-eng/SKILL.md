---
name: faber-menu-eng
description: Classifies menu items into Stars, Plowhorses, Puzzles, and Dogs using contribution margin and sales mix to boost profit without raising every price. Part of Faber Food (Food & Kitchen).
---

# Menu Engineering Profit-Popularity Matrix (`faber-menu-eng`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Classifies menu items into Stars, Plowhorses, Puzzles, and Dogs using contribution margin and sales mix to boost profit without raising every price.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Menu Engineering Profit-Popularity Matrix:
1. Item list with selling price, plate cost, and units sold: ____
2. Period (week/month): ____
3. Service type (dine-in / café / home-baker / delivery): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Item list with selling price, plate cost, and units sold | Required before finalizing | Ask once if missing |
| 2 | Period (week/month) | Required before finalizing | Ask once if missing |
| 3 | Service type (dine-in / café / home-baker / delivery) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Stars (High Pop / High CM)** | Protect quality, feature visibly, never cut portions | Verify locally when critical |
| **Plowhorses (High Pop / Low CM)** | Slightly raise price, tweak side/cost, or pair in combos | Verify locally when critical |
| **Puzzles (Low Pop / High CM)** | Rename descriptively, improve photo, train staff to suggest | Verify locally when critical |
| **Dogs (Low Pop / Low CM)** | Rework recipe, replace, or remove to reduce prep/waste | Verify locally when critical |
| **Avg CM Benchmark** | Total Contribution Margin ÷ Total Items Sold | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Chasing low food-cost % instead of high PHP/USD contribution margin (a drink at 15% cost makes less cash than a platter at 35% cost!).
2. **Avoid:** Offering 40+ menu items kills kitchen speed, raises spoilage, and overwhelms buyers.
3. **Avoid:** Keeping 'Dogs' just because the owner personally likes making them.
4. **Avoid:** Using identical unstyled text lists without highlighting high-margin Stars.

## 7. Pre-Answer Action Checklist

- [ ] List every item: price, plate cost, unit CM, and units sold in the last 30 days.
- [ ] Compute average CM and popularity threshold (`(1 / #items) × 0.70`).
- [ ] Plot each dish into Star / Plowhorse / Puzzle / Dog.
- [ ] Trim or test-reprice 2–3 Dogs and visually spotlight 2–3 Puzzles.
- [ ] Re-run matrix 30 days after menu updates.

## 8. Compact Output Template

```markdown
### Menu Engineering Profit-Popularity Matrix — Summary
- **Goal / Context:** <1 concise line>
- **Urgent Flags / Limits:** <None OR exact red flag>

### Key Numbers / Recommendations
| Item | Value / Action | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, legal, medical, structural, or licensed-trade risk:** Tell the user plainly when a licensed electrician, mechanic, vet, engineer, lawyer, doctor, or official agency must inspect or sign off.
- **Related suite router:** Return to `faber-food` when the user's request shifts to another task inside Faber Food.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-menu-eng` — *"Help me with menu engineering profit-popularity matrix. Ask me the quick questions first."*
- `/faber-menu-eng` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-menu-eng` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
