---
name: faber-solar-size
description: Calculates daily Wh load, solar panel array wattage, MPPT charge controller rating, battery bank Ah/Wh, and pure-sine inverter sizing. Part of Faber Hardware (Hardware).
---

# Off-Grid Solar, Battery & Inverter Sizing (`faber-solar-size`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Calculates daily Wh load, solar panel array wattage, MPPT charge controller rating, battery bank Ah/Wh, and pure-sine inverter sizing.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Off-Grid Solar, Battery & Inverter Sizing:
1. Appliance list (watts × hours/day): ____
2. Peak sun hours at location: ____
3. Autonomy days (backup without sun): ____
4. System voltage (12V / 24V / 48V): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Appliance list (watts × hours/day) | Required before finalizing | Ask once if missing |
| 2 | Peak sun hours at location | Required before finalizing | Ask once if missing |
| 3 | Autonomy days (backup without sun) | Required before finalizing | Ask once if missing |
| 4 | System voltage (12V / 24V / 48V) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Daily Load (Wh)** | Σ (Device Watts × Hours/Day) × 1.15 inverter loss factor | Verify locally when critical |
| **Panel Array (W)** | Daily Wh ÷ (Peak Sun Hours × 0.78 derate factor) | Verify locally when critical |
| **LiFePO4 Usable Bank** | (Daily Wh × Autonomy Days) ÷ 0.80 DoD | Verify locally when critical |
| **Lead-Acid Usable Bank** | (Daily Wh × Autonomy Days) ÷ 0.50 DoD | Verify locally when critical |
| **Inverter Size** | Continuous load × 1.25 (check 3× surge for fridges/pumps/AC) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Sizing solar panels with nameplate watts at STC without a ~0.75–0.80 heat/dust/wiring derate underproduces 25%+.
2. **Avoid:** Exceeding the MPPT controller's max open-circuit voltage (Voc) in series — cold mornings push Voc up 10–15%.
3. **Avoid:** Running a 2000 W inverter on a 12 V battery pulls ~185 A DC, requiring thick cables and risking voltage sag.
4. **Avoid:** Skipping DC-rated fuses/breakers (AC breakers cannot safely extinguish DC arcs).

## 7. Pre-Answer Action Checklist

- [ ] List both running watts and surge watts for motor appliances (fridge, pump, aircon).
- [ ] Choose system voltage: 12 V (≤1 kW), 24 V (1–3 kW), 48 V (3 kW+).
- [ ] Verify MPPT max Voc ≥ string Voc × 1.15 and max charge current ≥ Array W ÷ Battery V.
- [ ] Size wire gauge for ≤3% voltage drop on DC runs.
- [ ] Include DC fuse at battery positive terminal within 15–30 cm.

## 8. Compact Output Template

```markdown
### Off-Grid Solar, Battery & Inverter Sizing — Summary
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
- **Related suite router:** Return to `faber-hardware` when the user's request shifts to another task inside Faber Hardware.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-solar-size` — *"Help me with off-grid solar, battery & inverter sizing. Ask me the quick questions first."*
- `/faber-solar-size` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-solar-size` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
