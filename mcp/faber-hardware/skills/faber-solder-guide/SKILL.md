---
name: faber-solder-guide
description: Guides clean through-hole and SMD soldering, flux selection, iron temperatures, desoldering, and continuity/short checks. Part of Faber Hardware (Hardware).
---

# PCB Soldering, Rework & Cold-Joint Fix (`faber-solder-guide`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Guides clean through-hole and SMD soldering, flux selection, iron temperatures, desoldering, and continuity/short checks.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for PCB Soldering, Rework & Cold-Joint Fix:
1. Joint type (Through-hole / SMD / Wire / Connector): ____
2. Solder alloy (63/37 leaded vs SAC305 lead-free): ____
3. Iron wattage / station: ____
4. Issue (dull joint / bridge / lifted pad): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Joint type (Through-hole / SMD / Wire / Connector) | Required before finalizing | Ask once if missing |
| 2 | Solder alloy (63/37 leaded vs SAC305 lead-free) | Required before finalizing | Ask once if missing |
| 3 | Iron wattage / station | Required before finalizing | Ask once if missing |
| 4 | Issue (dull joint / bridge / lifted pad) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Leaded (63/37 SnPb)** | 315–345 °C tip temp (eutectic: melts/freezes sharply at 183 °C) | Verify locally when critical |
| **Lead-Free (SAC305)** | 350–380 °C tip temp (requires more active flux) | Verify locally when critical |
| **Contact Dwell Time** | 1–3 s per joint (longer delaminates copper pads) | Verify locally when critical |
| **Wire Tinning** | Twist strands, apply flux, wet iron tip, feed solder cleanly | Verify locally when critical |
| **Ventilation** | Always run fume extractor or cross-draft away from face | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Carrying solder on the iron tip to the joint burns off flux instantly — heat the pad+lead, then feed solder.
2. **Avoid:** Using plumbing acid-core flux on electronics corrodes copper traces permanently — rosin/no-clean ONLY.
3. **Avoid:** Moving the component while lead-free solder cools creates brittle grainy cold joints.
4. **Avoid:** Prying a partially melted through-hole part rips the copper barrel right out of the PCB.

## 7. Pre-Answer Action Checklist

- [ ] Match tip width to pad size (chisel/bevel tip transfers far more heat than a needle tip).
- [ ] Tin tip slightly before every joint for fast thermal bridge.
- [ ] Use rosin/no-clean flux generously on SMD pins and bridges (then clean with 99% IPA).
- [ ] Confirm concave fillet with zero balling, cracks, or solder bridges under magnification.
- [ ] Test power-to-ground resistance with a multimeter before energizing.

## 8. Compact Output Template

```markdown
### PCB Soldering, Rework & Cold-Joint Fix — Summary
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
- `/faber-solder-guide` — *"Help me with pcb soldering, rework & cold-joint fix. Ask me the quick questions first."*
- `/faber-solder-guide` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-solder-guide` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
