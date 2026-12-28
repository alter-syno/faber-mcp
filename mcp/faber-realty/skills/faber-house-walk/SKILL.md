---
name: faber-house-walk
description: Guides room-by-room inspection of structure, moisture/leaks, roof, electrical panel, plumbing pressure, windows, and drainage before buying or signing a lease. Part of Faber Realty (Property).
---

# Pre-Purchase & Move-In Property Check (`faber-house-walk`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Guides room-by-room inspection of structure, moisture/leaks, roof, electrical panel, plumbing pressure, windows, and drainage before buying or signing a lease.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Pre-Purchase & Move-In Property Check:
1. Property type (house / condo / apartment / lot): ____
2. Age & climate: ____
3. Purpose (buy / rent / move-in log): ____
4. Any known seller notes: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Property type (house / condo / apartment / lot) | Required before finalizing | Ask once if missing |
| 2 | Age & climate | Required before finalizing | Ask once if missing |
| 3 | Purpose (buy / rent / move-in log) | Required before finalizing | Ask once if missing |
| 4 | Any known seller notes | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Moisture Red Flags** | Bubbling paint, efflorescence (white powder), musty smell, ceiling rings | Verify locally when critical |
| **Crack Check** | Hairline vertical plaster = minor · Diagonal stair-step >3 mm = structural check | Verify locally when critical |
| **Water Pressure Test** | Open shower + sink simultaneously; check slow drains & under-sink drips | Verify locally when critical |
| **Electrical Check** | Test GFCI/RCD buttons, check breaker labeling, no warm outlets/scorch marks | Verify locally when critical |
| **Rainy Timing** | Inspect during/after heavy rain if possible to spot real roof/window leaks | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Trusting fresh bright paint over lower walls or ceilings (frequently masks recent water damage or mold).
2. **Avoid:** Skipping cell-signal, afternoon heat/sun orientation, and nighttime street-noise checks.
3. **Avoid:** Signing a lease without a timestamped move-in defect photo log risks losing your security deposit.
4. **Avoid:** Skipping HOA dues, special assessments, and flood-zone maps before committing.

## 7. Pre-Answer Action Checklist

- [ ] Walk exterior first: roof ridge, gutters, downspouts draining away from foundation, grading slope.
- [ ] Check interior walls/ceilings corners, window seals, floors (soft spots/slope), doors latching.
- [ ] Test plumbing (hot water speed, simultaneous flow, flush, under-sink P-traps) and electrical panel.
- [ ] Check attic/crawlspace for insulation, termites, and wiring splices if accessible.
- [ ] Photograph every defect with timestamped wide + close-up shots before closing or move-in.

## 8. Compact Output Template

```markdown
### Pre-Purchase & Move-In Property Check — Summary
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
- **Related suite router:** Return to `faber-realty` when the user's request shifts to another task inside Faber Realty.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-house-walk` — *"Help me with pre-purchase & move-in property check. Ask me the quick questions first."*
- `/faber-house-walk` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-house-walk` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
