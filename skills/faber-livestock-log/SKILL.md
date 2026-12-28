---
name: faber-livestock-log
description: Creates clean, printable record templates for backyard poultry, goats, pigs, or cattle covering feed conversion, vaccines, mortality, and biosecurity. Part of Faber Agri (Agriculture).
---

# Livestock Feed, Vaccine & Flock Records (`faber-livestock-log`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates clean, printable record templates for backyard poultry, goats, pigs, or cattle covering feed conversion, vaccines, mortality, and biosecurity.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Livestock Feed, Vaccine & Flock Records:
1. Animal type & headcount: ____
2. Purpose (eggs / meat / dairy / breeding): ____
3. Tracking period: ____
4. Existing issues or local vet schedule: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Animal type & headcount | Required before finalizing | Ask once if missing |
| 2 | Purpose (eggs / meat / dairy / breeding) | Required before finalizing | Ask once if missing |
| 3 | Tracking period | Required before finalizing | Ask once if missing |
| 4 | Existing issues or local vet schedule | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Broiler FCR Reference** | ~1.6–2.0 kg feed per kg live weight gain (modern lines) | Verify locally when critical |
| **Layer Feed Baseline** | ~110–125 g/hen/day (water intake ≈ 2× feed weight) | Verify locally when critical |
| **Withdrawal Period** | Strictly log drug name, dose, date & meat/egg withdrawal date | Verify locally when critical |
| **Mortality Log** | Record date, count, age, symptoms & carcass disposal | Verify locally when critical |
| **Biosecurity** | Footbath, visitor log, 14–30 day quarantine for new stock | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Skipping written withdrawal dates risks unsafe drug residues in eggs, milk, or meat.
2. **Avoid:** Mixing new birds/animals directly into an established flock introduces hidden respiratory diseases.
3. **Avoid:** Storing feed on bare damp floors causes mold/aflatoxin contamination.
4. **Avoid:** Tracking feed bags bought instead of feed consumed per batch hides rising feed costs.

## 7. Pre-Answer Action Checklist

- [ ] Create batch/pen IDs so every animal group has clean start date & headcount.
- [ ] Log daily feed issued, clean water checks, eggs/milk collected, and deaths.
- [ ] Record every vaccine/medication: product, batch #, dose, route, vet name, withdrawal date.
- [ ] Keep feed sealed off the floor in dry, rodent-proof bins.
- [ ] Review weekly FCR, egg-lay %, and mortality spike triggers (>1–2%/week → call vet).

## 8. Compact Output Template

```markdown
### Livestock Feed, Vaccine & Flock Records — Summary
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
- `/faber-livestock-log` — *"Help me with livestock feed, vaccine & flock records. Ask me the quick questions first."*
- `/faber-livestock-log` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-livestock-log` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
