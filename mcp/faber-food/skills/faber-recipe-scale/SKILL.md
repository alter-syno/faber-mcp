---
name: faber-recipe-scale
description: Scales recipes accurately by weight, pan area/volume, and baker's percentages so texture, seasoning, and rise hold up at any batch size. Part of Faber Food (Food & Kitchen).
---

# Recipe Scaling & Baker's Percentages (`faber-recipe-scale`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Scales recipes accurately by weight, pan area/volume, and baker's percentages so texture, seasoning, and rise hold up at any batch size.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Recipe Scaling & Baker's Percentages:
1. Original recipe ingredients & yield: ____
2. Target yield OR target pan size: ____
3. Baking vs stovetop: ____
4. Units (grams / oz / cups): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Original recipe ingredients & yield | Required before finalizing | Ask once if missing |
| 2 | Target yield OR target pan size | Required before finalizing | Ask once if missing |
| 3 | Baking vs stovetop | Required before finalizing | Ask once if missing |
| 4 | Units (grams / oz / cups) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Scale Factor** | Target Yield ÷ Original Yield (or Target Pan Area ÷ Original Pan Area) | Verify locally when critical |
| **Round Pan Area** | π × r² (8" round = 50.3 in² · 9" round = 63.6 in² → +26%) | Verify locally when critical |
| **Baker's %** | (Ingredient Weight ÷ Total Flour Weight) × 100 | Verify locally when critical |
| **Spices / Alcohol / Salt** | Scale at ~0.75–0.85× when jumping ≥3×, then taste-adjust | Verify locally when critical |
| **Egg Split** | Beat 1 egg (~50 g) and weigh exact fraction needed | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Multiplying pan baking time by 2× for a doubled batch burns the outside while leaving the center raw.
2. **Avoid:** Scaling baking powder/soda carelessly past 3× creates soapy/metallic flavor or volcano collapse.
3. **Avoid:** Using volume cups for flour (120 g scooped vs 160 g packed = dense dry bakes).
4. **Avoid:** Overcrowding a sauté pan when doubling meat steams instead of browning.

## 7. Pre-Answer Action Checklist

- [ ] Convert volumetric ingredients to grams first (flour ~120 g/cup, sugar ~200 g/cup, butter 227 g/cup).
- [ ] Multiply core ingredients by exact scale factor; trim salt/spices slightly on large batches.
- [ ] Match pan fill level (cakes 1/2 to 2/3 full) and adjust oven time conservatively (check early!).
- [ ] Cook meat in batches so pan stays hot for Maillard browning.
- [ ] Log final adjusted weights & bake time for repeat consistency.

## 8. Compact Output Template

```markdown
### Recipe Scaling & Baker's Percentages — Summary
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
- `/faber-recipe-scale` — *"Help me with recipe scaling & baker's percentages. Ask me the quick questions first."*
- `/faber-recipe-scale` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-recipe-scale` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
