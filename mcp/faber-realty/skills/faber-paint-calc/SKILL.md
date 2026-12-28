---
name: faber-paint-calc
description: Calculates net paintable area (subtracting doors/windows), primer needs, coat count, gallon/liter quantities, and supply checklist. Part of Faber Realty (Property).
---

# Wall Area, Primer & Paint Gallon Calc (`faber-paint-calc`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Calculates net paintable area (subtracting doors/windows), primer needs, coat count, gallon/liter quantities, and supply checklist.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Wall Area, Primer & Paint Gallon Calc:
1. Room length, width, height (m or ft): ____
2. Doors & windows count/size: ____
3. Surface state (new drywall / repaint / dark→light): ____
4. Paint coverage rate from can: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Room length, width, height (m or ft) | Required before finalizing | Ask once if missing |
| 2 | Doors & windows count/size | Required before finalizing | Ask once if missing |
| 3 | Surface state (new drywall / repaint / dark→light) | Required before finalizing | Ask once if missing |
| 4 | Paint coverage rate from can | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Gross Wall Area** | 2 × (Length + Width) × Height | Verify locally when critical |
| **Standard Deduction** | Door ≈ 1.8 m² (20 sq ft) · Window ≈ 1.4 m² (15 sq ft) | Verify locally when critical |
| **2-Coat Gallons** | (Net Area ÷ Coverage) × Coats × 1.10 waste/touch-up buffer | Verify locally when critical |
| **Primer Trigger** | New drywall, bare plaster, stains, glossy surfaces, dark→light shift | Verify locally when critical |
| **Sheen Guide** | Flat (ceilings) · Matte/Eggshell (rooms) · Satin/Semi-gloss (trim/bath/kitchen) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Buying flat matte paint for kitchens/bathrooms traps grease and moisture stains.
2. **Avoid:** Skipping primer over water stains, grease, or fresh patched drywall causes flashing and bleed-through.
3. **Avoid:** Mixing gallons from slightly different tint batches without 'boxing' (pouring together) creates visible wall seams.
4. **Avoid:** Painting over damp concrete/plaster before full cure causes peeling/blistering.

## 7. Pre-Answer Action Checklist

- [ ] Measure each wall cleanly and subtract major openings; add ceiling if painting.
- [ ] Verify exact coverage rate printed on the paint brand datasheet.
- [ ] Add primer coat + 10% buffer for rollers/cuts/future touch-ups.
- [ ] Specify prep supplies: painter's tape, drop cloths, putty, 120–180 grit sanding block, caulk.
- [ ] Box multiple cans of the same color together for uniform finish.

## 8. Compact Output Template

```markdown
### Wall Area, Primer & Paint Gallon Calc — Summary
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
- `/faber-paint-calc` — *"Help me with wall area, primer & paint gallon calc. Ask me the quick questions first."*
- `/faber-paint-calc` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-paint-calc` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
