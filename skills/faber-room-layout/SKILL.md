---
name: faber-room-layout
description: Plans functional furniture clearances, walking paths, door swings, layered lighting, and power outlet positions before buying or wiring. Part of Faber Realty (Property).
---

# Room Layout, Clearance & Lighting Plan (`faber-room-layout`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans functional furniture clearances, walking paths, door swings, layered lighting, and power outlet positions before buying or wiring.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Room Layout, Clearance & Lighting Plan:
1. Room dimensions & ceiling height: ____
2. Doors, windows & AC/outlet walls: ____
3. Primary room function: ____
4. Key furniture sizes: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Room dimensions & ceiling height | Required before finalizing | Ask once if missing |
| 2 | Doors, windows & AC/outlet walls | Required before finalizing | Ask once if missing |
| 3 | Primary room function | Required before finalizing | Ask once if missing |
| 4 | Key furniture sizes | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Main Walkway** | ≥90 cm (36 in) unobstructed flow path | Verify locally when critical |
| **Coffee Table Gap** | 40–45 cm (16–18 in) from sofa edge | Verify locally when critical |
| **Dining Chair Pull-Out** | ≥90 cm (36 in) behind table edge to wall/counter | Verify locally when critical |
| **Work Desk Depth** | ≥60–75 cm deep (eye-to-monitor 50–70 cm) | Verify locally when critical |
| **3-Layer Lighting** | Ambient (ceiling) + Task (desk/counter) + Accent (warm 2700–3000K) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Buying oversized sofas or beds that block closet doors, window curtains, or main walkways.
2. **Avoid:** Relying on one harsh 6500K cool-white ceiling bulb makes bedrooms/living rooms feel sterile.
3. **Avoid:** Placing a desk directly facing or backing an unshaded bright window causes screen glare.
4. **Avoid:** Forgetting outlets near sofa arms, nightstands, and kitchen appliance corners before drywall closes.

## 7. Pre-Answer Action Checklist

- [ ] Draw exact room envelope with door swing arcs, windows, columns, and AC unit.
- [ ] Place largest anchor piece first (bed/sofa/desk), checking 60–90 cm walkways.
- [ ] Tape furniture footprints on the floor before ordering bulky items.
- [ ] Layer lighting (warm 2700–3000K relax zones; neutral 4000K kitchen/study task zones).
- [ ] Map outlet heights/counts per appliance + switch locations beside entry doors.

## 8. Compact Output Template

```markdown
### Room Layout, Clearance & Lighting Plan — Summary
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
- **Related suite router:** Return to `faber-realty` when the user's request shifts to another task inside Faber Realty.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-room-layout` — *"Help me with room layout, clearance & lighting plan. Ask me the quick questions first."*
- `/faber-room-layout` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-room-layout` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
