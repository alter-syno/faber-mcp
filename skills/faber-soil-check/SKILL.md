---
name: faber-soil-check
description: Interprets soil texture, drainage, pH, and organic matter with practical amendment ratios without over-fertilizing. Part of Faber Agri (Agriculture).
---

# Soil pH, Drainage & Organic Amendments (`faber-soil-check`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Interprets soil texture, drainage, pH, and organic matter with practical amendment ratios without over-fertilizing.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Soil pH, Drainage & Organic Amendments:
1. Location/climate (tropical / temperate): ____
2. Crop type (leafy / fruiting / roots / ornamentals): ____
3. Observed issue (standing water / crusty / yellow leaves): ____
4. Test result or jar-test ratios: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Location/climate (tropical / temperate) | Required before finalizing | Ask once if missing |
| 2 | Crop type (leafy / fruiting / roots / ornamentals) | Required before finalizing | Ask once if missing |
| 3 | Observed issue (standing water / crusty / yellow leaves) | Required before finalizing | Ask once if missing |
| 4 | Test result or jar-test ratios | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Ideal Loam Texture** | ~40% sand · 40% silt · 20% clay (jar test) | Verify locally when critical |
| **Vegetable Target pH** | 6.0–6.8 (most macros/micros stay bioavailable) | Verify locally when critical |
| **Percolation Test** | 12-in hole drains 1–3 in/hr ideal (<0.5 in = compacted/clay) | Verify locally when critical |
| **Compost Top-Dress** | 2–5 cm (1–2 in) per season; avoid burying stems | Verify locally when critical |
| **Organic Matter** | Target 3–5% in garden beds for moisture & microbes | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Adding sand to heavy clay soil creates a concrete-like mix — use coarse compost/organic matter instead.
2. **Avoid:** Applying lime or sulfur blindly without a pH test can lock out iron, phosphorus, or manganese.
3. **Avoid:** Using fresh raw manure on edible beds burns roots and poses pathogen risk — compost 60–90+ days first.
4. **Avoid:** Assuming yellow leaves always mean nitrogen deficiency (iron chlorosis and overwatering look similar).

## 7. Pre-Answer Action Checklist

- [ ] Run the 24-hour mason-jar texture test and 1-hour drainage hole test.
- [ ] Measure soil pH with strips, probe, or local extension lab before adding lime/sulfur.
- [ ] Inspect drainage first if plants wilt in wet soil.
- [ ] Amend with finished compost and mulch (5–7 cm, kept 5 cm off plant crowns).
- [ ] Retest pH 3–4 weeks after any lime/sulfur adjustment.

## 8. Compact Output Template

```markdown
### Soil pH, Drainage & Organic Amendments — Summary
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
- `/faber-soil-check` — *"Help me with soil ph, drainage & organic amendments. Ask me the quick questions first."*
- `/faber-soil-check` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-soil-check` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
