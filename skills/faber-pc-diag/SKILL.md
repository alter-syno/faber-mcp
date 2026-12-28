---
name: faber-pc-diag
description: Isolates No-POST, random shutdowns, BSOD stop codes, throttling, and PSU faults step by step using swap/strip testing. Part of Faber Hardware (Hardware).
---

# PC No-POST, BSOD & Thermal Diagnostics (`faber-pc-diag`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Isolates No-POST, random shutdowns, BSOD stop codes, throttling, and PSU faults step by step using swap/strip testing.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for PC No-POST, BSOD & Thermal Diagnostics:
1. Symptom (No power / No display / BSOD / Shutdown / Slow): ____
2. Recent hardware or driver change: ____
3. Exact beep/LED code or BSOD stop code: ____
4. CPU/GPU temps under load: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Symptom (No power / No display / BSOD / Shutdown / Slow) | Required before finalizing | Ask once if missing |
| 2 | Recent hardware or driver change | Required before finalizing | Ask once if missing |
| 3 | Exact beep/LED code or BSOD stop code | Required before finalizing | Ask once if missing |
| 4 | CPU/GPU temps under load | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **CPU Idle / Load** | 30–50 °C idle · 65–85 °C load (≥95 °C = thermal throttle risk) | Verify locally when critical |
| **GPU Load** | 60–80 °C core · ≤105 °C hotspot on modern GPUs | Verify locally when critical |
| **NVMe SSD** | ≤70 °C sustained (throttle typically 75–85 °C) | Verify locally when critical |
| **PSU Rail Tolerance** | +12V ±5% (11.4–12.6 V) · +5V ±5% · +3.3V ±5% | Verify locally when critical |
| **BSOD MEMORY_MANAGEMENT** | Run MemTest86 with XMP/EXPO disabled first | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Skipping minimal-boot isolation (1 RAM stick, no extra drives/USB, integrated GPU if present) wastes hours.
2. **Avoid:** Forgetting to peel the clear plastic sticker off a new CPU cooler cold plate.
3. **Avoid:** Misreading WHEA_UNCORRECTABLE_ERROR as software when it usually signals unstable CPU/RAM voltage or dying NVMe.
4. **Avoid:** Testing PSU rails with software readings instead of a multimeter or known-good PSU.

## 7. Pre-Answer Action Checklist

- [ ] Check motherboard debug LEDs (CPU → DRAM → VGA → BOOT) or beep pattern.
- [ ] Reseat RAM in slot A2, clear CMOS (power off + remove coin battery 5 min or bridge JBAT1).
- [ ] Verify display cable is plugged into the GPU, not the motherboard (unless using iGPU).
- [ ] Check Windows Event Viewer (Critical ID 41 = unexpected power loss) & minidump stop code.
- [ ] Run SMART check (CrystalDiskInfo) + 1 pass MemTest86 before replacing parts.

## 8. Compact Output Template

```markdown
### PC No-POST, BSOD & Thermal Diagnostics — Summary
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
- `/faber-pc-diag` — *"Help me with pc no-post, bsod & thermal diagnostics. Ask me the quick questions first."*
- `/faber-pc-diag` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pc-diag` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
