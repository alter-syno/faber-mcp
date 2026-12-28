---
name: faber-kitchen-prep
description: Creates backward-scheduled cooking timelines so multi-dish dinners or big customer orders finish hot, safe, and stress-free together. Part of Faber Food (Food & Kitchen).
---

# Mise en Place & Batch-Cooking Timeline (`faber-kitchen-prep`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates backward-scheduled cooking timelines so multi-dish dinners or big customer orders finish hot, safe, and stress-free together.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Mise en Place & Batch-Cooking Timeline:
1. Dish list & serving/pickup time: ____
2. Equipment limits (burners, oven racks, fridge space): ____
3. Solo vs helper count: ____
4. Make-ahead tolerance: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Dish list & serving/pickup time | Required before finalizing | Ask once if missing |
| 2 | Equipment limits (burners, oven racks, fridge space) | Required before finalizing | Ask once if missing |
| 3 | Solo vs helper count | Required before finalizing | Ask once if missing |
| 4 | Make-ahead tolerance | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Rest Times** | Steak 5–10 min · Chicken 10 min · Large roast 15–30 min | Verify locally when critical |
| **Oven Rack Rule** | Stagger trays + rotate halfway for even browning | Verify locally when critical |
| **Prep Order** | Dry/cold herbs → veggies → raw meats LAST (separate board!) | Verify locally when critical |
| **Buffer Window** | Build 15–20 min cushion before serving/pickup | Verify locally when critical |
| **Box Assembly** | Hot items & crispy fries packed LAST (vent steam!) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Starting sauces and garnishes before chopping aromatics causes burnt pans and frantic pacing.
2. **Avoid:** Sealing hot crispy food inside airtight plastic boxes turns it soggy within 5 minutes.
3. **Avoid:** Overloading one electric circuit with air fryer + oven + rice cooker + kettle trips the breaker.
4. **Avoid:** Cutting raw chicken on the same board used for salad herbs without full soap/sanitize wash.

## 7. Pre-Answer Action Checklist

- [ ] Pull and measure every ingredient/pan before turning on heat (true mise en place).
- [ ] Schedule cold/sauce/marinade tasks the day before whenever quality holds.
- [ ] Work backward from T-0 pickup/serve time with explicit burner/oven assignments.
- [ ] Set timers for every dish (don't rely on memory).
- [ ] Include cleanup/sanitize resets between raw protein and ready-to-eat tasks.

## 8. Compact Output Template

```markdown
### Mise en Place & Batch-Cooking Timeline — Summary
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
- `/faber-kitchen-prep` — *"Help me with mise en place & batch-cooking timeline. Ask me the quick questions first."*
- `/faber-kitchen-prep` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-kitchen-prep` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
