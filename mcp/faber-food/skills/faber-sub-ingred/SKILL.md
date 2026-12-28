---
name: faber-sub-ingred
description: Provides functionally accurate swaps for allergies, budget, or missing items while preserving fat, acid, moisture, binding, and leavening. Part of Faber Food (Food & Kitchen).
---

# Smart Baking & Cooking Ingredient Swaps (`faber-sub-ingred`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Provides functionally accurate swaps for allergies, budget, or missing items while preserving fat, acid, moisture, binding, and leavening.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Smart Baking & Cooking Ingredient Swaps:
1. Missing/restricted ingredient: ____
2. Recipe role (baking / sauce / fry / marinade): ____
3. Allergies or dietary rules: ____
4. Available pantry items: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Missing/restricted ingredient | Required before finalizing | Ask once if missing |
| 2 | Recipe role (baking / sauce / fry / marinade) | Required before finalizing | Ask once if missing |
| 3 | Allergies or dietary rules | Required before finalizing | Ask once if missing |
| 4 | Available pantry items | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **1 cup Buttermilk** | 1 cup milk + 1 tbsp lemon juice or vinegar (rest 5–10 min) | Verify locally when critical |
| **1 tsp Baking Powder** | 1/4 tsp baking soda + 1/2 tsp cream of tartar | Verify locally when critical |
| **1 Egg (Binding/Moisture)** | 1 tbsp ground flax/chia + 3 tbsp water (rest 10 min) OR 1/4 cup applesauce | Verify locally when critical |
| **1 cup Cake Flour** | 1 cup AP flour minus 2 tbsp + 2 tbsp cornstarch (sift twice) | Verify locally when critical |
| **1 cup Heavy Cream (Cook)** | 3/4 cup milk + 1/4 cup melted butter (won't whip) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Swapping baking soda 1:1 for baking powder leaves no acid to react → bitter metallic taste and flat bake.
2. **Avoid:** Replacing butter with liquid oil in creamed cakes/cookies removes trapped air structure.
3. **Avoid:** Using flax/applesauce egg swaps in meringue, sponge, or angel-food cakes where eggs provide primary foam lift.
4. **Avoid:** Ignoring salt differences (salted butter adds ~1/4 tsp salt per 1/2 cup stick).

## 7. Pre-Answer Action Checklist

- [ ] Identify the ingredient's exact job (fat, acid, structure, lift, thickener, sweet).
- [ ] Pick a swap matching that job and check allergen safety.
- [ ] Adjust liquid/salt/baking time if swap changes hydration.
- [ ] Note texture differences honestly (e.g. 'won't whip', 'denser crumb').
- [ ] Test small batch first before selling or serving guests.

## 8. Compact Output Template

```markdown
### Smart Baking & Cooking Ingredient Swaps — Summary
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
- `/faber-sub-ingred` — *"Help me with smart baking & cooking ingredient swaps. Ask me the quick questions first."*
- `/faber-sub-ingred` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-sub-ingred` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
