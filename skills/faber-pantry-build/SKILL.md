---
name: faber-pantry-build
description: Builds a tight, high-utility pantry list matched to your cuisine style so you can cook 20+ real meals without buying random single-use bottles. Part of Faber Food (Food & Kitchen).
---

# Budget Essential Pantry & Spice List (`faber-pantry-build`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a tight, high-utility pantry list matched to your cuisine style so you can cook 20+ real meals without buying random single-use bottles.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Budget Essential Pantry & Spice List:
1. Cuisine focus (Filipino / Asian / Western / Mixed): ____
2. Household size: ____
3. Budget tier: ____
4. Cooking frequency & dietary needs: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Cuisine focus (Filipino / Asian / Western / Mixed) | Required before finalizing | Ask once if missing |
| 2 | Household size | Required before finalizing | Ask once if missing |
| 3 | Budget tier | Required before finalizing | Ask once if missing |
| 4 | Cooking frequency & dietary needs | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Acid Balance** | 1–2 versatile acids (cane/rice vinegar, calamansi/lemon) | Verify locally when critical |
| **Umami Core** | Soy sauce, fish sauce/oyster sauce, tomato paste, bouillon | Verify locally when critical |
| **Fats** | High-smoke neutral oil (canola/veg) + finishing oil (olive/sesame) | Verify locally when critical |
| **Dry Carbs** | Rice, pasta, oats, flour, dried beans/lentils | Verify locally when critical |
| **Spice Shelf Life** | Ground spices fade ~6–12 mo · Whole spices ~2–3 yrs | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Buying 12 specialty sauces for one recipe that expire untouched in the fridge door.
2. **Avoid:** Storing cooking oils and ground spices directly above a hot stove ruins flavor twice as fast.
3. **Avoid:** Confusing baking soda with baking powder or sweet soy with regular soy.
4. **Avoid:** Forgetting airtight containers for rice/flour invites pantry moths and weevils.

## 7. Pre-Answer Action Checklist

- [ ] Audit existing shelves FIRST before shopping (throw out rancid oils/expired cans).
- [ ] Buy core aromatics, 2 acids, 2 oils, 3 umami sauces, and versatile carbs.
- [ ] Add dry staples in sealed containers away from heat/sunlight.
- [ ] Group meals you actually enjoy cooking so every bottle rotates weekly.
- [ ] Apply FIFO (first in, first out) on restock day.

## 8. Compact Output Template

```markdown
### Budget Essential Pantry & Spice List — Summary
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
- `/faber-pantry-build` — *"Help me with budget essential pantry & spice list. Ask me the quick questions first."*
- `/faber-pantry-build` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pantry-build` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
