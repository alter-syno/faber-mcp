---
name: faber-drip-plan
description: Designs efficient gravity or pressurized drip irrigation zones with emitter spacing, pressure regulation, filtration, and watering schedules. Part of Faber Agri (Agriculture).
---

# Low-Water Drip Irrigation Layout (`faber-drip-plan`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Designs efficient gravity or pressurized drip irrigation zones with emitter spacing, pressure regulation, filtration, and watering schedules.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Low-Water Drip Irrigation Layout:
1. Plot/bed dimensions: ____
2. Water source (faucet / elevated tank / pump): ____
3. Crop spacing: ____
4. Soil type (sandy / loam / clay): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Plot/bed dimensions | Required before finalizing | Ask once if missing |
| 2 | Water source (faucet / elevated tank / pump) | Required before finalizing | Ask once if missing |
| 3 | Crop spacing | Required before finalizing | Ask once if missing |
| 4 | Soil type (sandy / loam / clay) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Operating Pressure** | 15–25 PSI (regulated inline) — never full 60+ PSI mains | Verify locally when critical |
| **Filter Mesh** | 120–150 mesh (100–130 micron) disc/screen filter mandatory | Verify locally when critical |
| **Emitter Flow** | 2 L/h (sandy/pots) · 4 L/h (loam/clay) · spaced 20–30 cm | Verify locally when critical |
| **Root-Zone Target** | Water to 15–30 cm soil depth (deep & less frequent) | Verify locally when critical |
| **Max Lateral Run** | Keep 16 mm poly line ≤60–90 m for uniform flow | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Skipping a pressure regulator blows barbed emitters right out of poly tubing.
2. **Avoid:** Skipping a filter lets tiny sediment clog half your emitters within 2 weeks.
3. **Avoid:** Mixing thirsty tomatoes and drought-tolerant herbs on the same zone over/underwaters one group.
4. **Avoid:** Running drip on the surface without mulch loses moisture and UV-degrades cheap tubing faster.

## 7. Pre-Answer Action Checklist

- [ ] Verify source flow rate (time how fast it fills a 10 L bucket).
- [ ] Install backflow preventer → Y-filter → pressure regulator → zone timer.
- [ ] Group plants with matching water demand on separate valves.
- [ ] Flush open line ends before sealing with figure-8 end caps.
- [ ] Run a 30-min wet test and check soil wetting bulb depth with a trowel.

## 8. Compact Output Template

```markdown
### Low-Water Drip Irrigation Layout — Summary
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
- `/faber-drip-plan` — *"Help me with low-water drip irrigation layout. Ask me the quick questions first."*
- `/faber-drip-plan` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-drip-plan` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
