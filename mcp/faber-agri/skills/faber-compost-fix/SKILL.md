---
name: faber-compost-fix
description: Fixes smelly, slimy, dry, cold, slow, or pest-attracting compost piles using verified carbon-to-nitrogen ratios and airflow adjustments. Part of Faber Agri (Agriculture).
---

# Compost Troubleshooting & C:N Ratios (`faber-compost-fix`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Fixes smelly, slimy, dry, cold, slow, or pest-attracting compost piles using verified carbon-to-nitrogen ratios and airflow adjustments.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Compost Troubleshooting & C:N Ratios:
1. Compost symptom (smelly / cold / dry / flies / slow): ____
2. Bin type (pile / tumbler / vermicompost): ____
3. Main inputs added: ____
4. Approximate moisture feel: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Compost symptom (smelly / cold / dry / flies / slow) | Required before finalizing | Ask once if missing |
| 2 | Bin type (pile / tumbler / vermicompost) | Required before finalizing | Ask once if missing |
| 3 | Main inputs added | Required before finalizing | Ask once if missing |
| 4 | Approximate moisture feel | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Brown:Green Volume** | 2–3 parts Browns (C) : 1 part Greens (N) by volume | Verify locally when critical |
| **Moisture Feel** | Squeezed handful feels like a wrung-out sponge (1–2 drops max) | Verify locally when critical |
| **Active Pile Temp** | 55–65 °C kills most weed seeds & pathogens (turn if >68 °C) | Verify locally when critical |
| **Minimum Hot Size** | ≈ 1 m × 1 m × 1 m (3×3×3 ft) to self-insulate | Verify locally when critical |
| **Finished Check** | Dark, crumbly, earthy smell — no recognizable food scraps | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Adding meat, dairy, oily leftovers, or pet waste attracts rats and creates anaerobic odors.
2. **Avoid:** Dumping thick wet grass clippings without dry leaves creates slimy, ammonia-smelling clumps.
3. **Avoid:** Putting diseased plants or invasive weed seeds into a cold backyard pile just spreads them next season.
4. **Avoid:** Leaving food scraps uncovered on top invites fruit flies and ants.

## 7. Pre-Answer Action Checklist

- [ ] Diagnose symptom: rotten-egg smell = too wet/low O₂ → add browns + turn.
- [ ] Cold/dry pile → add greens + sprinkle water evenly while turning.
- [ ] Always bury fresh kitchen scraps under 10–15 cm of dry browns.
- [ ] Chop bulky stems/branches smaller (<3 cm) to speed breakdown.
- [ ] Cure finished compost 2–4 weeks before applying to sensitive seedlings.

## 8. Compact Output Template

```markdown
### Compost Troubleshooting & C:N Ratios — Summary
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
- `/faber-compost-fix` — *"Help me with compost troubleshooting & c:n ratios. Ask me the quick questions first."*
- `/faber-compost-fix` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-compost-fix` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
