---
name: faber-ev-guide
description: Plans realistic home EV charging, Level 1/2 wiring basics, fast-charging curves, range math, and long-term battery-health habits. Part of Faber Auto (Automotive).
---

# EV Charging, Wallbox & Battery Health (`faber-ev-guide`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans realistic home EV charging, Level 1/2 wiring basics, fast-charging curves, range math, and long-term battery-health habits.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for EV Charging, Wallbox & Battery Health:
1. EV/hybrid model & battery kWh: ____
2. Daily commute distance: ____
3. Home electrical panel amperage: ____
4. Access to public DC fast chargers: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | EV/hybrid model & battery kWh | Required before finalizing | Ask once if missing |
| 2 | Daily commute distance | Required before finalizing | Ask once if missing |
| 3 | Home electrical panel amperage | Required before finalizing | Ask once if missing |
| 4 | Access to public DC fast chargers | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Daily Charge Limit** | NMC/NCA batteries: 20–80% daily (100% for trips) · LFP: ok to 100% weekly | Verify locally when critical |
| **Level 1 (120 V / 12 A)** | ~1.4 kW (~5–8 km range per hr) | Verify locally when critical |
| **Level 2 (230–240 V / 32 A)** | ~7.4 kW (~40–50 km range per hr) | Verify locally when critical |
| **NEC 80% Rule** | Max continuous charger amps = Breaker rating × 0.80 | Verify locally when critical |
| **Real-World Range** | Expect ~80–85% of WLTP rating (highway/AC/cold lower it further) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Using cheap residential outlets/extension cords for continuous high-amp EV charging causes melted sockets and fires.
2. **Avoid:** Leaving NMC batteries parked at 100% in hot sun accelerates calendar degradation.
3. **Avoid:** Planning road trips to 100% on DC fast chargers — 80→100% often takes as long as 20→80%.
4. **Avoid:** Ignoring home panel load capacity before installing a 7–11 kW wallbox.

## 7. Pre-Answer Action Checklist

- [ ] Check battery chemistry (NMC/NCA vs LFP) to set ideal daily charge cap.
- [ ] Have a licensed electrician install a dedicated circuit + GFCI/RCD + torque-checked terminals.
- [ ] Compare off-peak kWh rate vs gas cost per km.
- [ ] Plan road trips around 10–80% DC fast-charge hops.
- [ ] Keep tires properly inflated and pre-condition cabin while plugged in.

## 8. Compact Output Template

```markdown
### EV Charging, Wallbox & Battery Health — Summary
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
- **Related suite router:** Return to `faber-auto` when the user's request shifts to another task inside Faber Auto.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-ev-guide` — *"Help me with ev charging, wallbox & battery health. Ask me the quick questions first."*
- `/faber-ev-guide` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-ev-guide` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
