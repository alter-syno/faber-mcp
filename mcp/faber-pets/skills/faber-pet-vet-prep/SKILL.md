---
name: faber-pet-vet-prep
description: Organizes symptoms, timeline, diet, meds, and urgent red flags into a concise one-page vet handoff sheet (non-diagnostic). Part of Faber Pets (Pets).
---

# Vet Visit Symptom Log & Questions (`faber-pet-vet-prep`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Organizes symptoms, timeline, diet, meds, and urgent red flags into a concise one-page vet handoff sheet (non-diagnostic).

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Vet Visit Symptom Log & Questions:
1. Species, breed, age, sex, weight: ____
2. Main symptom & when it started: ____
3. Appetite, water, stool, urine, energy changes: ____
4. Current food, meds, vaccines: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Species, breed, age, sex, weight | Required before finalizing | Ask once if missing |
| 2 | Main symptom & when it started | Required before finalizing | Ask once if missing |
| 3 | Appetite, water, stool, urine, energy changes | Required before finalizing | Ask once if missing |
| 4 | Current food, meds, vaccines | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Normal Dog Temp/HR** | 38.0–39.2 °C · 60–140 bpm (varies by size) | Verify locally when critical |
| **Normal Cat Temp/HR** | 38.1–39.2 °C · 140–220 bpm | Verify locally when critical |
| **Resting Resp Rate** | Dogs/cats asleep: typically 15–30 breaths/min (>40 = check vet) | Verify locally when critical |
| **Urinary Blockage** | Male cat straining with zero urine = LIFE-THREATENING ER | Verify locally when critical |
| **Log Window** | Note exact start time, frequency, and short video of odd behavior | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Waiting 'just one more day' on emergency signs like pale gums, distended abdomen, or non-productive retching.
2. **Avoid:** Giving human OTC meds (ibuprofen, acetaminophen/paracetamol, aspirin) — toxic/fatal to dogs and especially cats.
3. **Avoid:** Forgetting to bring exact brand/mg of supplements, flea meds, or chewed wrappers.
4. **Avoid:** Trying to diagnose conditions online instead of handing clear timeline notes to the vet.

## 7. Pre-Answer Action Checklist

- [ ] Screen emergency red flags FIRST — if present, advise immediate vet clinic/ER.
- [ ] Document onset, duration, frequency, triggers, and appetite/water/litter changes.
- [ ] List exact food brand, treats, medications, and recent exposures (plants, trash, pests).
- [ ] Prepare 3–5 focused questions (causes to rule out, cost estimate, home watch signs).
- [ ] Capture a quick clear photo/video (stool, skin, gait, breathing) for the vet.

## 8. Compact Output Template

```markdown
### Vet Visit Symptom Log & Questions — Summary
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
- **Related suite router:** Return to `faber-pets` when the user's request shifts to another task inside Faber Pets.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-pet-vet-prep` — *"Help me with vet visit symptom log & questions. Ask me the quick questions first."*
- `/faber-pet-vet-prep` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-vet-prep` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
