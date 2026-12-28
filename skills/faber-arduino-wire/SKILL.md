---
name: faber-arduino-wire
description: Designs safe Arduino Uno/Nano/Mega breadboard wiring with resistor math, voltage dividers, flyback diodes, and current budgets. Part of Faber Hardware (Hardware).
---

# Arduino Safe Pinout & Wiring Guide (`faber-arduino-wire`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Designs safe Arduino Uno/Nano/Mega breadboard wiring with resistor math, voltage dividers, flyback diodes, and current budgets.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Arduino Safe Pinout & Wiring Guide:
1. Board model (Uno / Nano / Mega / Pro Mini): ____
2. Sensor/actuator list & voltage: ____
3. Power source (USB / barrel / battery): ____
4. Goal (read sensor / drive LED / motor / relay): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Board model (Uno / Nano / Mega / Pro Mini) | Required before finalizing | Ask once if missing |
| 2 | Sensor/actuator list & voltage | Required before finalizing | Ask once if missing |
| 3 | Power source (USB / barrel / battery) | Required before finalizing | Ask once if missing |
| 4 | Goal (read sensor / drive LED / motor / relay) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **LED Resistor** | R = (Vs − Vf) / I — e.g. (5 V − 2 V) / 0.015 A = 200 Ω → use 220 Ω | Verify locally when critical |
| **5V → 3.3V Divider** | R1 = 1 kΩ (series), R2 = 2 kΩ (to GND) → 5 × 2/(1+2) = 3.33 V | Verify locally when critical |
| **Per-Pin Safe Current** | ≤20 mA continuous (40 mA absolute damage threshold) | Verify locally when critical |
| **Total MCU Package** | ≤200 mA combined across all ATmega328P GPIO pins | Verify locally when critical |
| **Relay / Motor Coil** | Always drive via transistor/MOSFET + 1N4007/1N5819 flyback diode | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Connecting a 5 V output directly to a 3.3 V sensor pin (like ESP8266/OLED/SD card) without level shifting destroys it.
2. **Avoid:** Powering servos or DC motors directly from the Arduino 5 V pin causes brownout resets and burned regulator traces.
3. **Avoid:** Forgetting common ground (GND) between external motor power supply and Arduino breaks PWM/logic signals.
4. **Avoid:** Leaving digital input pins floating instead of using `INPUT_PULLUP` or a 10 kΩ pull-down resistor.

## 7. Pre-Answer Action Checklist

- [ ] Confirm every module's logic level (5 V vs 3.3 V) before wiring VCC.
- [ ] Calculate resistor values for every LED and pull-up/pull-down line.
- [ ] Add flyback diode across inductive loads (relays, solenoids, brushed motors).
- [ ] Tie all DC power grounds together cleanly (star ground for motors).
- [ ] Continuity-check VCC-to-GND with a multimeter before plugging in USB.

## 8. Compact Output Template

```markdown
### Arduino Safe Pinout & Wiring Guide — Summary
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
- `/faber-arduino-wire` — *"Help me with arduino safe pinout & wiring guide. Ask me the quick questions first."*
- `/faber-arduino-wire` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-arduino-wire` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
