---
name: faber-bake-trouble
description: Diagnoses dense cakes, sunken centers, flat cookies, gummy bread, tough pastry, and broken buttercream with exact cause-and-fix tables. Part of Faber Food (Food & Kitchen).
---

# Baking Defect Diagnosis & Fixes (`faber-bake-trouble`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Diagnoses dense cakes, sunken centers, flat cookies, gummy bread, tough pastry, and broken buttercream with exact cause-and-fix tables.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Baking Defect Diagnosis & Fixes:
1. Baked item (cake / cookie / bread / pastry / frosting): ____
2. Exact defect: ____
3. Oven type (convection / deck / gas) & temp: ____
4. Mixer/ingredient tweaks used: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Baked item (cake / cookie / bread / pastry / frosting) | Required before finalizing | Ask once if missing |
| 2 | Exact defect | Required before finalizing | Ask once if missing |
| 3 | Oven type (convection / deck / gas) & temp | Required before finalizing | Ask once if missing |
| 4 | Mixer/ingredient tweaks used | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Cake Sunk in Center** | Underbaked, oven door opened early, OR too much leavener | Verify locally when critical |
| **Flat Greasy Cookies** | Butter too warm, over-creamed, hot sheet, or too little flour | Verify locally when critical |
| **Dense / Tough Cake** | Over-mixed batter after adding flour (excess gluten developed) | Verify locally when critical |
| **Gummy Bread Crumb** | Sliced too hot OR under-proofed / low internal temp (<90–96 °C) | Verify locally when critical |
| **Expired Leavener Test** | Baking powder + hot water = fizz · Baking soda + vinegar = fizz | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Opening the oven door during the first 2/3 of cake baking collapses fragile structure with cold air.
2. **Avoid:** Slicing sourdough/artisan bread straight out of the oven releases steam needed to set the crumb.
3. **Avoid:** Using baking powder that's sat open in a humid kitchen for 12+ months.
4. **Avoid:** Putting raw cookie dough onto a still-hot baking tray from the previous batch.

## 7. Pre-Answer Action Checklist

- [ ] Verify true oven temp with a standalone oven thermometer.
- [ ] Test baking powder/soda fizz before starting expensive batches.
- [ ] Check ingredient temps (room-temp eggs/butter for cakes; cold butter for flaky pastry).
- [ ] Mix dry ingredients gently just until streaks disappear.
- [ ] Use toothpick + bounce-back / internal temp (cakes ~96–99 °C, enriched bread ~88–90 °C).

## 8. Compact Output Template

```markdown
### Baking Defect Diagnosis & Fixes — Summary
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
- `/faber-bake-trouble` — *"Help me with baking defect diagnosis & fixes. Ask me the quick questions first."*
- `/faber-bake-trouble` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-bake-trouble` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
