---
name: faber-food-safety
description: Applies USDA-aligned internal cooking temperatures, Danger Zone timing, safe thawing, cooling, and fridge/freezer storage windows. Part of Faber Food (Food & Kitchen).
---

# Safe Temps, Thawing & Storage Guide (`faber-food-safety`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Applies USDA-aligned internal cooking temperatures, Danger Zone timing, safe thawing, cooling, and fridge/freezer storage windows.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Safe Temps, Thawing & Storage Guide:
1. Food item (poultry / pork / beef / seafood / rice / leftovers): ____
2. Question (cooking temp / thawing / left-out time / fridge life): ____
3. Raw vs cooked: ____
4. Home vs commercial: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Food item (poultry / pork / beef / seafood / rice / leftovers) | Required before finalizing | Ask once if missing |
| 2 | Question (cooking temp / thawing / left-out time / fridge life) | Required before finalizing | Ask once if missing |
| 3 | Raw vs cooked | Required before finalizing | Ask once if missing |
| 4 | Home vs commercial | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Poultry (Chicken/Turkey)** | 74 °C (165 °F) minimum internal temp | Verify locally when critical |
| **Ground Beef / Pork** | 71 °C (160 °F) minimum internal temp | Verify locally when critical |
| **Whole Beef / Pork / Lamb** | 63 °C (145 °F) + 3-min rest | Verify locally when critical |
| **Fish / Shellfish** | 63 °C (145 °F) or opaque/flaking easily | Verify locally when critical |
| **Leftovers Reheat / Fridge** | Reheat to 74 °C (165 °F) · Eat within 3–4 days at ≤4 °C | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Leaving cooked rice at room temperature lets *Bacillus cereus* spores produce heat-resistant toxins (reheating won't kill them!).
2. **Avoid:** Thawing meat on the kitchen counter lets the outside sit in the Danger Zone while the center stays frozen.
3. **Avoid:** Washing raw chicken splashes *Campylobacter*/*Salmonella* bacteria up to 1 meter across the sink.
4. **Avoid:** Putting a giant deep pot of steaming stew straight into the fridge keeps the center warm for hours.

## 7. Pre-Answer Action Checklist

- [ ] Verify fridge ≤4 °C (40 °F) and freezer ≤−18 °C (0 °F).
- [ ] Thaw ONLY in fridge, cold water (changed every 30 min), or microwave (cook immediately).
- [ ] Check thickest part with a calibrated instant-read thermometer (not color alone).
- [ ] Cool hot leftovers in shallow containers to enter fridge promptly.
- [ ] When in doubt, throw it out — never taste-test questionable food.

## 8. Compact Output Template

```markdown
### Safe Temps, Thawing & Storage Guide — Summary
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
- `/faber-food-safety` — *"Help me with safe temps, thawing & storage guide. Ask me the quick questions first."*
- `/faber-food-safety` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-food-safety` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
