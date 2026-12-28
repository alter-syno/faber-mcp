---
name: faber-pet-food
description: Estimates daily calorie ranges, builds 7–10 day food transitions, and flags common toxic human foods for dogs and cats. Part of Faber Pets (Pets).
---

# Safe Pet Portions, Transitions & Toxins (`faber-pet-food`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Estimates daily calorie ranges, builds 7–10 day food transitions, and flags common toxic human foods for dogs and cats.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Safe Pet Portions, Transitions & Toxins:
1. Species, current weight (kg), ideal weight: ____
2. Life stage & neuter status: ____
3. Food kcal/cup or kcal/100g (from bag): ____
4. Foods/treats to check: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Species, current weight (kg), ideal weight | Required before finalizing | Ask once if missing |
| 2 | Life stage & neuter status | Required before finalizing | Ask once if missing |
| 3 | Food kcal/cup or kcal/100g (from bag) | Required before finalizing | Ask once if missing |
| 4 | Foods/treats to check | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **RER Formula** | 70 × (ideal_weight_kg ^ 0.75) kcal/day | Verify locally when critical |
| **Maintenance Multiplier** | Neutered adult dog ~1.6× · Cat ~1.2× · Inactive/weight loss 1.0× | Verify locally when critical |
| **Treat Cap** | ≤10% of total daily calories (prevents nutrient imbalance) | Verify locally when critical |
| **Transition Schedule** | Days 1–2: 75/25 · Days 3–4: 50/50 · Days 5–6: 25/75 · Day 7+: 100% | Verify locally when critical |
| **Top Toxins (Avoid)** | Xylitol, grapes/raisins, chocolate, onion/garlic, macadamia, lilies (cats) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Following generic 'cup' charts on the bag ignores huge kcal differences across brands (300 vs 500 kcal/cup).
2. **Avoid:** Switching kibble cold-turkey causes vomiting/diarrhea even when the new food is healthy.
3. **Avoid:** Allowing cats to skip eating >24–48 hours risks hepatic lipidosis (fatty liver emergency).
4. **Avoid:** Feeding raw/cooked bones (splinters, broken teeth, GI perforation).

## 7. Pre-Answer Action Checklist

- [ ] Confirm the food carries an AAFCO/FEDIAF 'complete & balanced' statement for the life stage.
- [ ] Calculate daily kcal from ideal weight (confirm weight-loss plans with vet).
- [ ] Divide kcal by exact kcal-per-gram from the bag and weigh meals when possible.
- [ ] Run a strict 7–10 day gradual mix transition.
- [ ] Keep fresh water available constantly and screen every human snack for toxins.

## 8. Compact Output Template

```markdown
### Safe Pet Portions, Transitions & Toxins — Summary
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
- **Related suite router:** Return to `faber-pets` when the user's request shifts to another task inside Faber Pets.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-pet-food` — *"Help me with safe pet portions, transitions & toxins. Ask me the quick questions first."*
- `/faber-pet-food` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-food` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
