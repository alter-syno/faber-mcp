---
name: faber-crop-cal
description: Builds a realistic sowing, transplanting, succession-planting, and harvest calendar matched to local climate, rainy/dry seasons, or frost dates. Part of Faber Agri (Agriculture).
---

# Planting, Sun & Harvest Calendar (`faber-crop-cal`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a realistic sowing, transplanting, succession-planting, and harvest calendar matched to local climate, rainy/dry seasons, or frost dates.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Planting, Sun & Harvest Calendar:
1. Region / climate (wet/dry season or frost zone): ____
2. Available sun hours/day: ____
3. Space (beds / pots / plot size): ____
4. Crops wanted: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Region / climate (wet/dry season or frost zone) | Required before finalizing | Ask once if missing |
| 2 | Available sun hours/day | Required before finalizing | Ask once if missing |
| 3 | Space (beds / pots / plot size) | Required before finalizing | Ask once if missing |
| 4 | Crops wanted | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Full Sun Crops** | Tomato, chili, eggplant, squash, corn (6–8+ h direct sun) | Verify locally when critical |
| **Partial Sun Crops** | Lettuce, pechay/bok choy, spinach, cilantro (3–5 h) | Verify locally when critical |
| **Succession Cadence** | Sow leafy greens every 14–21 days for steady harvest | Verify locally when critical |
| **Days to Maturity** | Radish 25–30 d · Leafy 30–45 d · Tomato 65–85 d · Chili 75–100 d | Verify locally when critical |
| **Crop Rotation** | 3–4 yr cycle: Leafy → Fruiting → Root → Legume | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Planting cool-season lettuce/spinach into peak afternoon tropical heat causes instant bolting and bitterness.
2. **Avoid:** Sowing the entire seed packet on day 1 creates a 1-week glut followed by nothing.
3. **Avoid:** Forgetting to track transplanting dates separately from direct-sow dates skews harvest estimates by 3–4 weeks.
4. **Avoid:** Growing nightshades (tomato/eggplant/chili) in the exact same soil every cycle builds soil-borne wilt.

## 7. Pre-Answer Action Checklist

- [ ] Map actual sun hours across morning/noon/afternoon (not guesses).
- [ ] Group crops by water need and sun requirement.
- [ ] Mark rainy/dry or last-frost windows before finalizing start dates.
- [ ] Schedule succession sowings every 2–3 weeks for fast greens.
- [ ] Record actual germination & harvest dates to refine next season.

## 8. Compact Output Template

```markdown
### Planting, Sun & Harvest Calendar — Summary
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
- `/faber-crop-cal` — *"Help me with planting, sun & harvest calendar. Ask me the quick questions first."*
- `/faber-crop-cal` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-crop-cal` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
