---
name: faber-hydro-setup
description: Configures non-circulating Kratky, Deep Water Culture, or NFT hydroponic systems with target pH, EC/PPM, aeration, and algae control. Part of Faber Agri (Agriculture).
---

# Hydroponics Kratky, DWC & NFT Setup (`faber-hydro-setup`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Configures non-circulating Kratky, Deep Water Culture, or NFT hydroponic systems with target pH, EC/PPM, aeration, and algae control.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Hydroponics Kratky, DWC & NFT Setup:
1. System type (Kratky / DWC / NFT / Ebb & Flow): ____
2. Crop (lettuce / herbs / tomatoes / peppers): ____
3. Water source (tap / RO / rain): ____
4. Reservoir volume (liters): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | System type (Kratky / DWC / NFT / Ebb & Flow) | Required before finalizing | Ask once if missing |
| 2 | Crop (lettuce / herbs / tomatoes / peppers) | Required before finalizing | Ask once if missing |
| 3 | Water source (tap / RO / rain) | Required before finalizing | Ask once if missing |
| 4 | Reservoir volume (liters) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Leafy Greens EC / pH** | EC 1.0–1.6 mS/cm (500–800 ppm @ 500 scale) · pH 5.8–6.2 | Verify locally when critical |
| **Fruiting Crops EC / pH** | EC 2.0–3.0 mS/cm · pH 5.8–6.3 | Verify locally when critical |
| **Reservoir Size** | ≥4 L per lettuce head · ≥15–20 L per fruiting plant (Kratky) | Verify locally when critical |
| **Water Temp Safe Max** | ≤24 °C (above 26 °C DO drops & root rot spikes) | Verify locally when critical |
| **Mixing Order** | Add Part A → stir → Part B → stir → adjust pH LAST | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Mixing concentrated Part A and Part B nutrients together before diluting causes instant calcium/sulfate precipitation (cloudy lockout).
2. **Avoid:** Using clear/translucent buckets lets light in, fueling explosive algae growth and starving roots of oxygen.
3. **Avoid:** Refilling a Kratky jar all the way to the top drowns the air roots the plant developed.
4. **Avoid:** Ignoring tap-water starting EC (>0.5 mS/cm skews nutrient strength measurements).

## 7. Pre-Answer Action Checklist

- [ ] Measure baseline tap-water pH and EC before mixing nutrients.
- [ ] Light-proof reservoir, tubing, and net-pot collars completely.
- [ ] Mix nutrients strictly in water (Part A, wait/stir, Part B, wait/stir), then tune pH.
- [ ] Keep DWC air stone running 24/7 (aim ~1 L/min air per 4 L reservoir).
- [ ] Log pH/EC every 2–3 days and swap solution every 2–3 weeks.

## 8. Compact Output Template

```markdown
### Hydroponics Kratky, DWC & NFT Setup — Summary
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
- `/faber-hydro-setup` — *"Help me with hydroponics kratky, dwc & nft setup. Ask me the quick questions first."*
- `/faber-hydro-setup` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-hydro-setup` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
