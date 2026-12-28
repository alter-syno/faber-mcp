---
name: faber-aquarium-cycle
description: Walks through fishless nitrogen cycling, water parameter testing, safe water changes, and realistic bioload stocking checks. Part of Faber Pets (Pets).
---

# Aquarium Nitrogen Cycle & Stocking Check (`faber-aquarium-cycle`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Walks through fishless nitrogen cycling, water parameter testing, safe water changes, and realistic bioload stocking checks.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Aquarium Nitrogen Cycle & Stocking Check:
1. Tank size (liters/gallons): ____
2. Filter & heater setup: ____
3. Water type (freshwater / planted / coldwater): ____
4. Target fish/shrimp species: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Tank size (liters/gallons) | Required before finalizing | Ask once if missing |
| 2 | Filter & heater setup | Required before finalizing | Ask once if missing |
| 3 | Water type (freshwater / planted / coldwater) | Required before finalizing | Ask once if missing |
| 4 | Target fish/shrimp species | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Ammonia (NH₃)** | 0 ppm (≥0.25 ppm stresses/burns gills) | Verify locally when critical |
| **Nitrite (NO₂⁻)** | 0 ppm (blocks oxygen uptake in blood) | Verify locally when critical |
| **Nitrate (NO₃⁻)** | Target ≤20 ppm (max ~40 ppm before water change) | Verify locally when critical |
| **Cycle Duration** | Typically 4–6 weeks fishless (faster with seeded filter media) | Verify locally when critical |
| **Water Change** | 20–30% weekly with dechlorinated temperature-matched water | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Replacing all filter cartridges at once throws away the entire beneficial bacteria colony and crashes the cycle.
2. **Avoid:** Rinsing filter sponges under chlorinated tap water kills nitrifying bacteria — swish gently in removed tank water.
3. **Avoid:** Trusting 'tank is safe after 24 hours' pet-store myths adds fish straight into toxic ammonia spikes.
4. **Avoid:** Ignoring adult fish size (common goldfish/plecos outgrow tiny bowls fast).

## 7. Pre-Answer Action Checklist

- [ ] Dose water conditioner/dechlorinator every time tap water enters the tank.
- [ ] Use liquid test kit (e.g. API Master) to confirm 2 ppm ammonia clears to 0 NH₃ / 0 NO₂ in 24 h.
- [ ] Match species temp, pH, hardness, and adult size BEFORE buying.
- [ ] Rinse filter media ONLY in old tank water during maintenance.
- [ ] Feed lightly once daily (only what fish finish in 60–90 seconds).

## 8. Compact Output Template

```markdown
### Aquarium Nitrogen Cycle & Stocking Check — Summary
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
- `/faber-aquarium-cycle` — *"Help me with aquarium nitrogen cycle & stocking check. Ask me the quick questions first."*
- `/faber-aquarium-cycle` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-aquarium-cycle` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
