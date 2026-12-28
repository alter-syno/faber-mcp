---
name: faber-3dprint-fix
description: Diagnoses stringing, warping, layer shifts, elephants foot, z-banding, and under-extrusion with concrete slicer & hardware adjustments. Part of Faber Hardware (Hardware).
---

# FDM 3D Print Defect & Slicer Fixes (`faber-3dprint-fix`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Diagnoses stringing, warping, layer shifts, elephants foot, z-banding, and under-extrusion with concrete slicer & hardware adjustments.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for FDM 3D Print Defect & Slicer Fixes:
1. Defect symptom: ____
2. Filament type (PLA / PETG / ABS / TPU): ____
3. Printer & extruder type (Bowden / Direct Drive): ____
4. Nozzle temp, bed temp, and speed: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Defect symptom | Required before finalizing | Ask once if missing |
| 2 | Filament type (PLA / PETG / ABS / TPU) | Required before finalizing | Ask once if missing |
| 3 | Printer & extruder type (Bowden / Direct Drive) | Required before finalizing | Ask once if missing |
| 4 | Nozzle temp, bed temp, and speed | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **PLA Retraction** | Direct Drive: 0.4–1.2 mm @ 35–45 mm/s · Bowden: 4–6 mm @ 40–50 mm/s | Verify locally when critical |
| **PETG Adhesion** | Clean PEI + light glue stick barrier (prevents over-bonding damage) | Verify locally when critical |
| **First Layer Speed** | 20–30 mm/s, 100% flow, cooling fan OFF for layer 1–2 | Verify locally when critical |
| **Elephant's Foot** | First-layer horizontal expansion: −0.10 to −0.25 mm | Verify locally when critical |
| **E-Steps / Rotation** | Extrude 100 mm; calibrate within ±0.5 mm error | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Blaming slicer retraction for stringing when the real culprit is wet filament (crackling/steam bubbles).
2. **Avoid:** Printing PETG directly on bare smooth PEI without a release agent can tear chunks off the build plate.
3. **Avoid:** Tightening belts until they twang like a bass string wears stepper bearings and causes layer shifts.
4. **Avoid:** Changing 5 slicer settings at once makes it impossible to know which fix worked.

## 7. Pre-Answer Action Checklist

- [ ] Dry filament first if popping/stringing appears (PLA 45–50 °C 4 h, PETG 60–65 °C 6 h).
- [ ] Verify bed cleanliness (warm dish soap + water beats IPA alone for oils).
- [ ] Check Z-offset with a single-layer square test until lines fuse cleanly with no ridges.
- [ ] Tune one variable at a time using a 15-min calibration tower (temp → retraction → flow).
- [ ] Inspect belt tension, grub screws on pulleys, and gantry squareness for layer shifts.

## 8. Compact Output Template

```markdown
### FDM 3D Print Defect & Slicer Fixes — Summary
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
- **Related suite router:** Return to `faber-hardware` when the user's request shifts to another task inside Faber Hardware.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-3dprint-fix` — *"Help me with fdm 3d print defect & slicer fixes. Ask me the quick questions first."*
- `/faber-3dprint-fix` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-3dprint-fix` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
