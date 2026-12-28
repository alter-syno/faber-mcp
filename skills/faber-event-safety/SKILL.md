---
name: faber-event-safety
description: Builds a practical safety checklist covering crowd flow, exits, first-aid station, electrical cords, heat/hydration, weather backup, and lost-child plan. Part of Faber Nonprofit (Community).
---

# Community Event Safety & Backup Plan (`faber-event-safety`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a practical safety checklist covering crowd flow, exits, first-aid station, electrical cords, heat/hydration, weather backup, and lost-child plan.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Community Event Safety & Backup Plan:
1. Event type & expected crowd size: ____
2. Indoor vs outdoor: ____
3. Duration & season/weather risk: ____
4. Special attendees (kids / seniors / PWDs): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Event type & expected crowd size | Required before finalizing | Ask once if missing |
| 2 | Indoor vs outdoor | Required before finalizing | Ask once if missing |
| 3 | Duration & season/weather risk | Required before finalizing | Ask once if missing |
| 4 | Special attendees (kids / seniors / PWDs) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Capacity Safety** | Respect posted venue max; keep 1.2 m+ main aisle/exit paths clear | Verify locally when critical |
| **First Aid** | Visible marked station + stocked kit + trained first-aider on site | Verify locally when critical |
| **Weather Backup** | Trigger rule for rain/lightning/extreme heat (pause/move/cancel) | Verify locally when critical |
| **Cable Safety** | Tape/ramp ALL crossing power cords; GFCI/RCD on outdoor gear | Verify locally when critical |
| **Accessibility** | Step-free path, reserved seating, accessible restroom access | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Blocking emergency exits with merch tables, stacked chairs, or sound racks.
2. **Avoid:** Running outdoor electrical extension strips on wet grass without cover/RCD protection.
3. **Avoid:** No written decision-maker for calling a lightning/storm evacuation.
4. **Avoid:** No hydration station during outdoor midday community events.

## 7. Pre-Answer Action Checklist

- [ ] Confirm venue capacity, clear marked exits, and fire-extinguisher locations.
- [ ] Designate named Safety Lead, First-Aid point, and nearest ER/clinic route.
- [ ] Tape down cables, secure tents/banners against wind gusts, check shade & water.
- [ ] Write concrete rain/storm/heat contingency trigger and PA announcement plan.
- [ ] Hold 5-min staff/volunteer safety walk before gates open.

## 8. Compact Output Template

```markdown
### Community Event Safety & Backup Plan — Summary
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
- **Related suite router:** Return to `faber-nonprofit` when the user's request shifts to another task inside Faber Nonprofit.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-event-safety` — *"Help me with community event safety & backup plan. Ask me the quick questions first."*
- `/faber-event-safety` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-event-safety` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
