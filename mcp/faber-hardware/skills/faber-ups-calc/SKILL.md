---
name: faber-ups-calc
description: Sizes standby/line-interactive/online UPS units for PCs, routers, servers, and medical/home gear with true-watt and PF math. Part of Faber Hardware (Hardware).
---

# UPS Wattage, VA & Runtime Sizing (`faber-ups-calc`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Sizes standby/line-interactive/online UPS units for PCs, routers, servers, and medical/home gear with true-watt and PF math.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for UPS Wattage, VA & Runtime Sizing:
1. Connected devices & max watts: ____
2. Desired runtime (minutes): ____
3. PSU type (Active PFC vs standard): ____
4. Budget & waveform need: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Connected devices & max watts | Required before finalizing | Ask once if missing |
| 2 | Desired runtime (minutes) | Required before finalizing | Ask once if missing |
| 3 | PSU type (Active PFC vs standard) | Required before finalizing | Ask once if missing |
| 4 | Budget & waveform need | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Min UPS Watts** | Total peak watts × 1.25 headroom | Verify locally when critical |
| **VA Conversion** | VA = Watts ÷ Power Factor (e.g. 450 W ÷ 0.7 = 643 VA → 800–1000 VA) | Verify locally when critical |
| **Runtime Reality** | A 1000 VA/600 W UPS typically gives 5–12 min at 50% load (300 W) | Verify locally when critical |
| **Battery Life** | Sealed lead-acid (SLA) lasts 2–4 yrs; heat cuts life in half per +10 °C | Verify locally when critical |
| **Router Micro-UPS** | 12 V DC mini-UPS gives 4–8 h vs ~1 h on AC UPS (no inverter loss) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Plugging laser printers or space heaters into UPS battery outlets overloads and trips the inverter immediately.
2. **Avoid:** Buying simulated-sine-wave UPS for a modern Active-PFC PC PSU can cause instant shutdown on transfer.
3. **Avoid:** Forgetting to read the UPS Watt rating (not just the big VA number on the box).
4. **Avoid:** Running the battery to 0% repeatedly degrades SLA plates permanently.

## 7. Pre-Answer Action Checklist

- [ ] Sum only essential loads (PC + 1 monitor + router; skip speakers/printers).
- [ ] Confirm pure sine wave output for Active-PFC PSUs and NAS/servers.
- [ ] Check manufacturer runtime curve at your exact watt load (not 'up to' max claim).
- [ ] Keep UPS ventilated and plan battery replacement every 2–3 years.
- [ ] Configure OS auto-shutdown via USB at 20–30% remaining battery.

## 8. Compact Output Template

```markdown
### UPS Wattage, VA & Runtime Sizing — Summary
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
- `/faber-ups-calc` — *"Help me with ups wattage, va & runtime sizing. Ask me the quick questions first."*
- `/faber-ups-calc` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-ups-calc` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
