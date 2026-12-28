---
name: faber-noise-diag
description: Narrows down squeals, grinds, knocks, clunks, hums, and vibrations by speed, braking, turning, and engine RPM. Part of Faber Auto (Automotive).
---

# Car & Bike Noise & Vibration Guide (`faber-noise-diag`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Narrows down squeals, grinds, knocks, clunks, hums, and vibrations by speed, braking, turning, and engine RPM.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Car & Bike Noise & Vibration Guide:
1. Sound description (squeal / grind / clunk / hum / tick): ____
2. When it happens (braking / turning / bumps / cold start / highway): ____
3. Approximate location: ____
4. Vehicle type: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Sound description (squeal / grind / clunk / hum / tick) | Required before finalizing | Ask once if missing |
| 2 | When it happens (braking / turning / bumps / cold start / highway) | Required before finalizing | Ask once if missing |
| 3 | Approximate location | Required before finalizing | Ask once if missing |
| 4 | Vehicle type | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Grind on Braking** | Metal-on-metal pads/rotors → stop/repair immediately | Verify locally when critical |
| **Click on Sharp Turn** | Outer CV joint boot/axle wear (front-wheel drive) | Verify locally when critical |
| **Hum Rising w/ Speed** | Wheel bearing (changes pitch slightly when swerving left/right) | Verify locally when critical |
| **Squeal at Start/AC** | Worn serpentine belt or weak belt tensioner | Verify locally when critical |
| **Clunk Over Bumps** | Sway bar end links, ball joints, or worn strut mounts | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Driving past brake wear-indicator squeal into metal-on-metal grinding doubles rotor repair cost.
2. **Avoid:** Turning up the radio to ignore a deep rhythmic engine knock (rod bearing warning).
3. **Avoid:** Assuming highway steering-wheel vibration is always alignment (often bent wheel or out-of-balance tire!).
4. **Avoid:** Crawling under a car held up ONLY by a scissor/floor jack — always use rated jack stands + wheel chocks.

## 7. Pre-Answer Action Checklist

- [ ] Note exact trigger: idle vs RPM, speed-dependent vs brake-dependent, straight vs turning.
- [ ] Check safe visual basics first (wheel lug tightness, tire nails, loose heat shield, belt cracks).
- [ ] Prioritize brakes, steering, suspension, and hub bearings as urgent safety inspections.
- [ ] Record a clear 10-second phone video to play for the mechanic.
- [ ] Never test unsafe brake/wheel issues at highway speeds.

## 8. Compact Output Template

```markdown
### Car & Bike Noise & Vibration Guide — Summary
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
- **Related suite router:** Return to `faber-auto` when the user's request shifts to another task inside Faber Auto.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-noise-diag` — *"Help me with car & bike noise & vibration guide. Ask me the quick questions first."*
- `/faber-noise-diag` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-noise-diag` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
