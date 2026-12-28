---
name: faber-device-buy
description: Compares tech purchases objectively by real-world bottlenecks (RAM, SSD, panel, battery, repairability, thermals) rather than marketing numbers. Part of Faber Hardware (Hardware).
---

# Laptop, Phone & Monitor Spec Comparison (`faber-device-buy`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Compares tech purchases objectively by real-world bottlenecks (RAM, SSD, panel, battery, repairability, thermals) rather than marketing numbers.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Laptop, Phone & Monitor Spec Comparison:
1. Device type (Laptop / Phone / Monitor): ____
2. Budget & local market: ____
3. Primary workload: ____
4. 2–3 shortlisted models: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Device type (Laptop / Phone / Monitor) | Required before finalizing | Ask once if missing |
| 2 | Budget & local market | Required before finalizing | Ask once if missing |
| 3 | Primary workload | Required before finalizing | Ask once if missing |
| 4 | 2–3 shortlisted models | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Minimum Laptop RAM** | 16 GB in 2026+ (8 GB soldered causes constant SSD swapping) | Verify locally when critical |
| **Laptop Brightness** | ≥300 nits indoors · ≥400 nits near windows/outdoors | Verify locally when critical |
| **Color Accuracy** | ≥99% sRGB / ΔE < 2 for photo/design (avoid 45% NTSC TN panels) | Verify locally when critical |
| **Phone Storage** | Avoid 64 GB; UFS 3.1/4.0 feels far snappier than eMMC | Verify locally when critical |
| **USB-C Port Check** | Confirm DisplayPort Alt Mode + PD wattage (not data-only USB-C) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Paying for a high-end CPU paired with 8 GB soldered RAM or a dim 250-nit 45% NTSC screen.
2. **Avoid:** Confusing peak HDR brightness claims with sustained full-screen SDR brightness.
3. **Avoid:** Ignoring battery Wh rating (45 Wh vs 75 Wh matters more than 'up to 18 hours' marketing).
4. **Avoid:** Skipping warranty & local service-center availability checks.

## 7. Pre-Answer Action Checklist

- [ ] Compare sustained benchmark & thermal throttling reviews (not burst 10-second scores).
- [ ] Check whether RAM and SSD are upgradable or soldered.
- [ ] Verify exact port speeds (USB 3.2 Gen 2 vs Thunderbolt/USB4) and HDMI version.
- [ ] Check software/OS security update commitment length (especially for phones).
- [ ] Verify seller warranty terms and return window before checkout.

## 8. Compact Output Template

```markdown
### Laptop, Phone & Monitor Spec Comparison — Summary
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
- `/faber-device-buy` — *"Help me with laptop, phone & monitor spec comparison. Ask me the quick questions first."*
- `/faber-device-buy` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-device-buy` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
