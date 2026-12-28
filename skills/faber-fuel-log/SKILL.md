---
name: faber-fuel-log
description: Tracks real full-tank-to-full-tank fuel economy (km/L, L/100km, MPG), cost per km, and flags sudden drops caused by maintenance issues. Part of Faber Auto (Automotive).
---

# Fuel Efficiency & Cost-per-km Tracker (`faber-fuel-log`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Tracks real full-tank-to-full-tank fuel economy (km/L, L/100km, MPG), cost per km, and flags sudden drops caused by maintenance issues.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Fuel Efficiency & Cost-per-km Tracker:
1. Odometer delta (km or mi): ____
2. Liters/gallons filled to auto-click: ____
3. Fuel price per liter/gallon: ____
4. Driving mix (city/highway): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Odometer delta (km or mi) | Required before finalizing | Ask once if missing |
| 2 | Liters/gallons filled to auto-click | Required before finalizing | Ask once if missing |
| 3 | Fuel price per liter/gallon | Required before finalizing | Ask once if missing |
| 4 | Driving mix (city/highway) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **km/L** | Distance (km) ÷ Liters filled | Verify locally when critical |
| **L/100 km** | (Liters ÷ Distance km) × 100 | Verify locally when critical |
| **MPG (US)** | Miles ÷ US Gallons (1 gal = 3.785 L) | Verify locally when critical |
| **Cost per km** | Total Fuel Spend ÷ Distance (km) | Verify locally when critical |
| **Drop Alert** | Sudden ≥15% drop → check PSI, air filter, brakes dragging, O₂ sensor | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Estimating consumption from partial top-ups or the fuel needle gauge creates huge errors.
2. **Avoid:** Buying premium high-octane fuel for an engine rated for regular wastes money with zero efficiency gain.
3. **Avoid:** Carrying unused heavy cargo/roof racks increases highway drag noticeably.
4. **Avoid:** Excessive idle warm-ups (>30–60 s on modern EFI engines) waste fuel unnecessarily.

## 7. Pre-Answer Action Checklist

- [ ] Reset trip meter to 0 at every full fill-up (stop at first pump click).
- [ ] Record date, odometer, trip distance, liters/gallons, price, and driving mix.
- [ ] Average 3–4 full tanks before judging efficiency changes.
- [ ] Check cold tire PSI first when economy dips.
- [ ] Review cost/km monthly against transit or route alternatives.

## 8. Compact Output Template

```markdown
### Fuel Efficiency & Cost-per-km Tracker — Summary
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
- `/faber-fuel-log` — *"Help me with fuel efficiency & cost-per-km tracker. Ask me the quick questions first."*
- `/faber-fuel-log` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-fuel-log` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
