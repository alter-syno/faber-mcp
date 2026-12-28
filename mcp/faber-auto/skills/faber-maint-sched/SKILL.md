---
name: faber-maint-sched
description: Builds a clear OEM-style service schedule for oil, filters, brake fluid, coolant, transmission fluid, belts, spark plugs, and tires. Part of Faber Auto (Automotive).
---

# Vehicle Maintenance Interval Schedule (`faber-maint-sched`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a clear OEM-style service schedule for oil, filters, brake fluid, coolant, transmission fluid, belts, spark plugs, and tires.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Vehicle Maintenance Interval Schedule:
1. Vehicle type (gas / diesel / hybrid / motorcycle): ____
2. Current odometer (km or mi): ____
3. Driving pattern (city stop-and-go / highway / dusty): ____
4. Last service done: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Vehicle type (gas / diesel / hybrid / motorcycle) | Required before finalizing | Ask once if missing |
| 2 | Current odometer (km or mi) | Required before finalizing | Ask once if missing |
| 3 | Driving pattern (city stop-and-go / highway / dusty) | Required before finalizing | Ask once if missing |
| 4 | Last service done | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Engine Oil (Synthetic)** | 5,000–10,000 km or 6–12 mo (whichever comes FIRST) | Verify locally when critical |
| **Brake Fluid (DOT 3/4)** | Every 2–3 years (hygroscopic: absorbs water → lower boil point) | Verify locally when critical |
| **Tire Rotation** | Every 8,000–10,000 km for even tread wear | Verify locally when critical |
| **Coolant / Antifreeze** | Check OEM spec (typ. 40,000–100,000 km or 3–5 yrs) | Verify locally when critical |
| **Timing Belt** | Replace strictly at OEM interval (often 60–100k km; snap = engine damage) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Waiting only for mileage while ignoring time limits degrades oil, brake fluid, and rubber belts on low-km cars.
2. **Avoid:** Using wrong transmission fluid spec (CVT vs DCT vs ATF) destroys transmissions quickly.
3. **Avoid:** Ignoring 'severe service' conditions when driving daily in heavy stop-and-go traffic.
4. **Avoid:** Forgetting motorcycles need chain clean/lube every 500–800 km (or after heavy rain).

## 7. Pre-Answer Action Checklist

- [ ] Look up exact OEM owner's manual specs for oil viscosity, fluid grades, and torque.
- [ ] Apply severe-service intervals if commuting in heat/traffic/dust.
- [ ] Log every service: date, odometer, parts/fluid brand, shop/DIY notes.
- [ ] Inspect battery age (typical 2–4 yrs), wipers, lights, and tire PSI monthly.
- [ ] Prioritize overdue safety items (brakes, tires, timing belt) first.

## 8. Compact Output Template

```markdown
### Vehicle Maintenance Interval Schedule — Summary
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
- `/faber-maint-sched` — *"Help me with vehicle maintenance interval schedule. Ask me the quick questions first."*
- `/faber-maint-sched` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-maint-sched` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
