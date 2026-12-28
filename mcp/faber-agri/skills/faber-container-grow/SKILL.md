---
name: faber-container-grow
description: Matches container size, drainage, potting mix, weight limits, and feeding schedules for productive balcony, patio, and rooftop pots. Part of Faber Agri (Agriculture).
---

# Small-Space Balcony & Pot Gardening (`faber-container-grow`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Matches container size, drainage, potting mix, weight limits, and feeding schedules for productive balcony, patio, and rooftop pots.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Small-Space Balcony & Pot Gardening:
1. Space type (balcony / window / rooftop): ____
2. Direct sun hours: ____
3. Plants wanted: ____
4. Pot material & size: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Space type (balcony / window / rooftop) | Required before finalizing | Ask once if missing |
| 2 | Direct sun hours | Required before finalizing | Ask once if missing |
| 3 | Plants wanted | Required before finalizing | Ask once if missing |
| 4 | Pot material & size | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Herbs / Radish / Lettuce** | 15–20 cm deep (2–5 L pot) | Verify locally when critical |
| **Chili / Eggplant / Bush Bean** | 30 cm+ deep (12–20 L pot) | Verify locally when critical |
| **Indeterminate Tomato** | 35–45 cm deep (25–40 L pot + sturdy cage/stake) | Verify locally when critical |
| **Potting Mix Ratio** | 60% coco coir/peat · 25% finished compost · 15% perlite/rice hull | Verify locally when critical |
| **Weight Safety** | Wet soil weighs ~1.2–1.5 kg/L (check balcony load rating!) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Filling containers with heavy native garden dirt turns into waterlogged brick and drowns roots.
2. **Avoid:** Putting gravel at the bottom of a pot 'for drainage' actually raises the perched water table higher.
3. **Avoid:** Using dark plastic pots in direct tropical sun cooks roots past 40 °C (wrap/shade pots if needed).
4. **Avoid:** Forgetting balcony wind dries containers 2–3× faster than sheltered gardens.

## 7. Pre-Answer Action Checklist

- [ ] Verify multiple unobstructed drainage holes and a saucer you empty after rain.
- [ ] Choose right pot volume per crop so roots never stunt early.
- [ ] Use lightweight potting mix + perlite/rice hulls (especially on upper balconies).
- [ ] Check soil moisture 3–5 cm deep with a finger before watering.
- [ ] Feed lightly every 10–14 days with balanced liquid/organic fertilizer once flowering.

## 8. Compact Output Template

```markdown
### Small-Space Balcony & Pot Gardening — Summary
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
- **Related suite router:** Return to `faber-agri` when the user's request shifts to another task inside Faber Agri.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-container-grow` — *"Help me with small-space balcony & pot gardening. Ask me the quick questions first."*
- `/faber-container-grow` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-container-grow` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
