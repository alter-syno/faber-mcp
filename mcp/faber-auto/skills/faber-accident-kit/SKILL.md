---
name: faber-accident-kit
description: Step-by-step immediate safety, medical, photo-documentation, police-report, and insurance-claim checklist after a crash. Part of Faber Auto (Automotive).
---

# Roadside Accident Steps & Claim Prep (`faber-accident-kit`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Step-by-step immediate safety, medical, photo-documentation, police-report, and insurance-claim checklist after a crash.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Roadside Accident Steps & Claim Prep:
1. Current status (safe / injuries / blocking road): ____
2. Country/local emergency context: ____
3. Vehicles involved: ____
4. Insurance type (comprehensive / TPL): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Current status (safe / injuries / blocking road) | Required before finalizing | Ask once if missing |
| 2 | Country/local emergency context | Required before finalizing | Ask once if missing |
| 3 | Vehicles involved | Required before finalizing | Ask once if missing |
| 4 | Insurance type (comprehensive / TPL) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **First Priority** | Move to safety if minor · Hazards ON · Warning triangle 30–50 m behind | Verify locally when critical |
| **Emergency Call** | Injuries / fire / severe damage → call local emergency services FIRST | Verify locally when critical |
| **Photo Set (Min 8)** | Wide scene · damage close-ups · both plates · license · reg · road signs | Verify locally when critical |
| **Claim Window** | Notify insurer promptly (often 24–72 h limit in policy terms) | Verify locally when critical |
| **Document Check** | ID, driver's license, OR/CR registration, insurance policy copy, pen | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Standing between stopped vehicles in a live traffic lane (high secondary-collision risk).
2. **Avoid:** Signing informal cash-settlement waivers on the spot before hidden frame/internal damage is inspected.
3. **Avoid:** Deleting dashcam footage or letting loop-recording overwrite the clip.
4. **Avoid:** Arguing about fault roadside instead of exchanging calm facts and letting insurers/police review.

## 7. Pre-Answer Action Checklist

- [ ] Check yourself and passengers for injuries; call emergency services if anyone is hurt.
- [ ] Turn on hazard lights, place reflective warning triangle, move off road if safe/minor.
- [ ] Photograph scene, skid marks, positions, plates, damage, and weather/lighting.
- [ ] Exchange names, phone numbers, insurer/policy #, and plate numbers; save dashcam clip immediately.
- [ ] Obtain official police report reference number and notify your insurer before repairs.

## 8. Compact Output Template

```markdown
### Roadside Accident Steps & Claim Prep — Summary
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
- `/faber-accident-kit` — *"Help me with roadside accident steps & claim prep. Ask me the quick questions first."*
- `/faber-accident-kit` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-accident-kit` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
