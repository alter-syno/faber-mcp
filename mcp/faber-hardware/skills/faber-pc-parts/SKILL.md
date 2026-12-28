---
name: faber-pc-parts
description: Checks CPU, GPU, PSU, RAM, motherboard, cooling, and case compatibility with real wattage headroom and bottleneck checks. Part of Faber Hardware (Hardware).
---

# Balanced PC Build & Bottleneck Audit (`faber-pc-parts`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Checks CPU, GPU, PSU, RAM, motherboard, cooling, and case compatibility with real wattage headroom and bottleneck checks.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Balanced PC Build & Bottleneck Audit:
1. Use case (Gaming / 3D / Dev / Office): ____
2. Budget & currency: ____
3. Target resolution / refresh rate: ____
4. Existing parts to reuse: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Use case (Gaming / 3D / Dev / Office) | Required before finalizing | Ask once if missing |
| 2 | Budget & currency | Required before finalizing | Ask once if missing |
| 3 | Target resolution / refresh rate | Required before finalizing | Ask once if missing |
| 4 | Existing parts to reuse | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **PSU Headroom** | Sustained load × 1.35 (min 1.25× for ATX 3.0/3.1 transient spikes) | Verify locally when critical |
| **RAM Channels** | Always 2 sticks (A2/B2) for dual-channel; avoid single-channel | Verify locally when critical |
| **GPU Clearance** | Case max GPU length ≥ GPU length + 15 mm cable bend room | Verify locally when critical |
| **Cooler Height** | Case max CPU cooler height ≥ cooler spec + 5 mm | Verify locally when critical |
| **VRM Pairing** | ≥10+2 phase VRM for sustained 125 W+ TDP CPUs | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Pairing a locked budget motherboard with an unlocked high-TDP CPU causes thermal VRM throttling under sustained load.
2. **Avoid:** Using daisy-chained PCIe power cables on 250 W+ GPUs instead of dedicated PSU rails increases connector heat.
3. **Avoid:** Mixing mismatched RAM kits (different die/timings) forces fallback to base JEDEC 4800 MT/s or 2133 MHz.
4. **Avoid:** Ignoring 12V-2x6 / 12VHPWR bend radius (keep straight ≥35 mm from connector).

## 7. Pre-Answer Action Checklist

- [ ] Verify exact CPU socket & BIOS revision support for the chosen motherboard.
- [ ] Sum CPU PL2/PPT + GPU TBP + 100 W platform overhead; round up PSU wattage.
- [ ] Confirm M.2 slot lane sharing (some boards disable SATA ports or drop GPU PCIe x16 to x8).
- [ ] Check motherboard front-panel headers match case USB-C / USB 3.2 ports.
- [ ] Verify airflow direction: front/bottom intake, rear/top exhaust (slight positive pressure).

## 8. Compact Output Template

```markdown
### Balanced PC Build & Bottleneck Audit — Summary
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
- `/faber-pc-parts` — *"Help me with balanced pc build & bottleneck audit. Ask me the quick questions first."*
- `/faber-pc-parts` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pc-parts` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
