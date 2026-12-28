---
name: faber-cater-calc
description: Estimates realistic food weights, rice/starch, dessert, drinks, ice, and buffer portions by guest count, event length, and meal style. Part of Faber Food (Food & Kitchen).
---

# Event Portion, Drink & Ice Calculator (`faber-cater-calc`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Estimates realistic food weights, rice/starch, dessert, drinks, ice, and buffer portions by guest count, event length, and meal style.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Event Portion, Drink & Ice Calculator:
1. Guest count (adults vs kids): ____
2. Event duration (hours): ____
3. Style (buffet / plated / finger food / potluck): ____
4. Drink types (non-alc / beer / wine / coffee): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Guest count (adults vs kids) | Required before finalizing | Ask once if missing |
| 2 | Event duration (hours) | Required before finalizing | Ask once if missing |
| 3 | Style (buffet / plated / finger food / potluck) | Required before finalizing | Ask once if missing |
| 4 | Drink types (non-alc / beer / wine / coffee) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Main Protein (Cooked)** | 150–180 g/adult (buffet +15% buffer if 2 mains, ~110 g each) | Verify locally when critical |
| **Cooked Rice / Starch** | 150–200 g cooked (~65–80 g raw rice) per adult | Verify locally when critical |
| **Sides / Salad** | 100–120 g per adult | Verify locally when critical |
| **Drinks** | 2 drinks first hr + 1 drink each extra hr per guest | Verify locally when critical |
| **Ice Estimate** | 0.5–1.0 kg per guest (chilling drinks + serving cups in heat) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Calculating cooked rice portions using dry weight under-makes food by 2.5× (or over-makes 2.5×!).
2. **Avoid:** Forgetting extra ice in warm/outdoor venues — drinks run warm within 45 minutes.
3. **Avoid:** Putting the most expensive protein FIRST in the buffet line empties it before the back half eats.
4. **Avoid:** Skipping allergen/dietary labels (nuts, shellfish, pork, dairy) on buffet trays.

## 7. Pre-Answer Action Checklist

- [ ] Split adult vs kid counts (kids ≈ 0.5× adult portion).
- [ ] Add +10% safety buffer for surprise plus-ones or hearty eaters.
- [ ] Order buffet line strategically: plates → rice/starch → veggies/sides → mains.
- [ ] Plan chafing fuel/warming trays and cold-holding ice beds (Danger Zone safe).
- [ ] Pack take-home boxes & labels for safe leftover distribution.

## 8. Compact Output Template

```markdown
### Event Portion, Drink & Ice Calculator — Summary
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
- `/faber-cater-calc` — *"Help me with event portion, drink & ice calculator. Ask me the quick questions first."*
- `/faber-cater-calc` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-cater-calc` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
