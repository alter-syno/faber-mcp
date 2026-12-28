---
name: faber-esp32-iot
description: Plans reliable ESP32/ESP32-S3/C3 IoT sensor nodes with strapping-pin safety, ADC2 Wi-Fi conflicts, MQTT topics, and battery life math. Part of Faber Hardware (Hardware).
---

# ESP32 Wi-Fi, MQTT & Deep-Sleep Design (`faber-esp32-iot`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans reliable ESP32/ESP32-S3/C3 IoT sensor nodes with strapping-pin safety, ADC2 Wi-Fi conflicts, MQTT topics, and battery life math.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for ESP32 Wi-Fi, MQTT & Deep-Sleep Design:
1. Chip variant (ESP32 / S3 / C3 / C6): ____
2. Sensors & connectivity (Wi-Fi / BLE / LoRa): ____
3. Power source & target battery days: ____
4. Wake/publish interval: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Chip variant (ESP32 / S3 / C3 / C6) | Required before finalizing | Ask once if missing |
| 2 | Sensors & connectivity (Wi-Fi / BLE / LoRa) | Required before finalizing | Ask once if missing |
| 3 | Power source & target battery days | Required before finalizing | Ask once if missing |
| 4 | Wake/publish interval | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Logic Voltage** | 3.3 V absolute (max ~3.6 V); NOT 5 V tolerant | Verify locally when critical |
| **Wi-Fi TX Peak** | 180–260 mA typical (size LDO/cap ≥500 mA + 470 µF bulk cap) | Verify locally when critical |
| **Deep-Sleep Current** | 10–150 µA on bare/dev boards (check onboard LED & USB-UART drain) | Verify locally when critical |
| **Battery Life Formula** | Hours = (mAh × 0.8) / Avg_mA (weighted active vs sleep duty cycle) | Verify locally when critical |
| **ADC2 Conflict** | ADC2 pins cannot be used while Wi-Fi is active — use ADC1 (GPIO32–39) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Using strapping pins (GPIO0, GPIO2, GPIO12, GPIO15) for sensors that pull the pin wrong at boot bricks flashing.
2. **Avoid:** Measuring battery voltage on ADC2 while Wi-Fi is enabled returns errors or garbage readings.
3. **Avoid:** Expecting months of battery life on a dev board whose AMS1117 regulator and power LED burn 5–10 mA in sleep.
4. **Avoid:** Hardcoding Wi-Fi/MQTT credentials in committed firmware instead of NVS/env headers.

## 7. Pre-Answer Action Checklist

- [ ] Assign analog sensors to ADC1 pins only; avoid input-only GPIO34–39 for outputs.
- [ ] Pick I2C pins explicitly (e.g. SDA=21, SCL=22 on classic ESP32) with 4.7 kΩ pull-ups.
- [ ] Use non-blocking MQTT reconnect with exponential backoff and retained availability topic (`status/online`).
- [ ] Compute weighted active-vs-sleep current before buying batteries.
- [ ] Add hardware watchdog (`esp_task_wdt`) and clean brownout handling.

## 8. Compact Output Template

```markdown
### ESP32 Wi-Fi, MQTT & Deep-Sleep Design — Summary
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
- `/faber-esp32-iot` — *"Help me with esp32 wi-fi, mqtt & deep-sleep design. Ask me the quick questions first."*
- `/faber-esp32-iot` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-esp32-iot` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
