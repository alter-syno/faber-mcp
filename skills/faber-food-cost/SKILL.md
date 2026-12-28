---
name: faber-food-cost
description: Calculates true per-serving cost including trim/yield loss, packaging, fuel/overhead, platform commissions, and target food-cost %. Part of Faber Food (Food & Kitchen).
---

# Recipe Costing, Waste Factor & Menu Price (`faber-food-cost`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Calculates true per-serving cost including trim/yield loss, packaging, fuel/overhead, platform commissions, and target food-cost %.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Recipe Costing, Waste Factor & Menu Price:
1. Ingredient pack prices & weights: ____
2. Yield/servings per batch: ____
3. Packaging + delivery-app fee %: ____
4. Target food-cost % (typ. 28–35%): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Ingredient pack prices & weights | Required before finalizing | Ask once if missing |
| 2 | Yield/servings per batch | Required before finalizing | Ask once if missing |
| 3 | Packaging + delivery-app fee % | Required before finalizing | Ask once if missing |
| 4 | Target food-cost % (typ. 28–35%) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Ingredient Cost/Serving** | Batch Ingredient Cost ÷ Actual Usable Servings | Verify locally when critical |
| **Total Plate Cost** | Food + Packaging + Sauce/Condiments + Oil/Spice buffer (+5–8%) | Verify locally when critical |
| **Base Selling Price** | Total Plate Cost ÷ 0.30 (for 30% food cost target) | Verify locally when critical |
| **App Commission Gross-Up** | Direct Price ÷ (1 − Platform Fee %) (e.g. ÷ 0.75 for 25% fee) | Verify locally when critical |
| **Waste / Trim Yield** | As-Purchased (AP) ÷ Edible Portion (EP) adjusts true cost/kg | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Ignoring garlic, oil, salt, parchment, boxes, stickers, and gas/electricity eats 10–15% of margin silently.
2. **Avoid:** Selling on delivery apps at the exact same walk-in price lets 20–30% commissions erase profit.
3. **Avoid:** Pricing based on competitor prices without knowing your own plate cost.
4. **Avoid:** Forgetting raw-to-cooked yield loss (e.g. 1 kg raw chicken breast ≈ 700–750 g cooked).

## 7. Pre-Answer Action Checklist

- [ ] Weigh actual pack prices into cost-per-gram.
- [ ] Add AP→EP trim/cooking loss for meats and produce.
- [ ] Include packaging, disposable cutlery, sauces, and 5–8% misc buffer.
- [ ] Divide by target food-cost % (25–35%) AND gross up separately for delivery apps.
- [ ] Re-cost top-selling items quarterly as ingredient prices shift.

## 8. Compact Output Template

```markdown
### Recipe Costing, Waste Factor & Menu Price — Summary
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
- `/faber-food-cost` — *"Help me with recipe costing, waste factor & menu price. Ask me the quick questions first."*
- `/faber-food-cost` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-food-cost` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
