---
name: faber-seed-start
description: Plans sowing depth, moisture, temperature, lighting, thinning, and hardening-off steps for high germination rates and strong seedlings. Part of Faber Agri (Agriculture).
---

# Seed Germination & Transplant Guide (`faber-seed-start`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans sowing depth, moisture, temperature, lighting, thinning, and hardening-off steps for high germination rates and strong seedlings.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Seed Germination & Transplant Guide:
1. Seeds being started: ____
2. Indoor tray vs direct sow: ____
3. Current ambient temp: ____
4. Light source (sunlight / grow light): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Seeds being started | Required before finalizing | Ask once if missing |
| 2 | Indoor tray vs direct sow | Required before finalizing | Ask once if missing |
| 3 | Current ambient temp | Required before finalizing | Ask once if missing |
| 4 | Light source (sunlight / grow light) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Sowing Depth** | ≈ 2× seed thickness (surface-press tiny seeds) | Verify locally when critical |
| **Germination Temp** | Cool crops 15–22 °C · Warm crops 24–30 °C | Verify locally when critical |
| **Seedling Light** | 14–16 h/day, LED panel 10–15 cm above canopy (prevents legginess) | Verify locally when critical |
| **Hardening Off** | 7–10 days gradual outdoor sun/wind exposure before transplant | Verify locally when critical |
| **Transplant Timing** | When 2–3 sets of TRUE leaves appear (not just cotyledons) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Leaving humidity domes on after germination triggers damping-off fungus (pinched/rotting stems).
2. **Avoid:** Starting seeds on a dim windowsill produces tall, weak, leggy stems that flop permanently.
3. **Avoid:** Planting fragile seedlings straight into harsh afternoon sun without hardening off causes sun-scald.
4. **Avoid:** Overwatering trays keeps media soggy and suffocates germinating embryos.

## 7. Pre-Answer Action Checklist

- [ ] Use sterile, fine-textured seed-starting mix (never heavy garden soil in cells).
- [ ] Label EVERY tray with crop name + exact sow date.
- [ ] Bottom-water gently once sprouted; remove dome immediately at 50% emergence.
- [ ] Thin crowded cells by snipping extras at soil level (don't yank neighboring roots).
- [ ] Harden off gradually over 7 days, transplanting on a cloudy afternoon.

## 8. Compact Output Template

```markdown
### Seed Germination & Transplant Guide — Summary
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
- `/faber-seed-start` — *"Help me with seed germination & transplant guide. Ask me the quick questions first."*
- `/faber-seed-start` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-seed-start` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
