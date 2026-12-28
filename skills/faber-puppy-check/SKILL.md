---
name: faber-puppy-check
description: Builds a calm first-month setup covering puppy-proofing, feeding/potty schedule, vet vaccine reminders, socialization, and alone-time practice. Part of Faber Pets (Pets).
---

# First-30-Days Puppy Checklist (`faber-puppy-check`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a calm first-month setup covering puppy-proofing, feeding/potty schedule, vet vaccine reminders, socialization, and alone-time practice.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for First-30-Days Puppy Checklist:
1. Puppy age (weeks) & expected adult size: ____
2. Home type (apartment / house with yard): ____
3. Work schedule (home / office): ____
4. Current vaccine records: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Puppy age (weeks) & expected adult size | Required before finalizing | Ask once if missing |
| 2 | Home type (apartment / house with yard) | Required before finalizing | Ask once if missing |
| 3 | Work schedule (home / office) | Required before finalizing | Ask once if missing |
| 4 | Current vaccine records | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Feeding Frequency** | 8–12 wk: 3–4 meals/day · 4–6 mo: 2–3 · Adult: 2 | Verify locally when critical |
| **Sleep Need** | Puppies sleep 18–20 hrs/day (cranky biting = overtired!) | Verify locally when critical |
| **Socialization Window** | 3–14 weeks: short calm exposures + treats (sounds, surfaces, people) | Verify locally when critical |
| **Vaccine Gap** | Follow vet core series (DHPP/Rabies) before dog parks/high-risk soil | Verify locally when critical |
| **Alone-Time Prep** | Start with 10–30 second calm absences, build gradually | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Taking an unvaccinated puppy to dog parks or high-traffic sidewalks risks fatal parvovirus.
2. **Avoid:** Flooding a scared puppy with crowds or forced petting creates lifelong fear.
3. **Avoid:** Skipping scheduled crate naps — overtired puppies turn into relentless land-sharks.
4. **Avoid:** Waiting months to touch paws/ears/mouth makes future grooming and vet exams stressful.

## 7. Pre-Answer Action Checklist

- [ ] Puppy-proof floor level: cords, trash, cleaners, socks, toxic plants, small choke hazards.
- [ ] Set up quiet crate/playpen zone with water and safe chew toys.
- [ ] Book initial vet wellness exam within 72 hours for vaccine/deworming schedule.
- [ ] Log potty times, meals, naps, and short positive socialization wins daily.
- [ ] Practice gentle paw/ear/collar handling paired with tiny treats.

## 8. Compact Output Template

```markdown
### First-30-Days Puppy Checklist — Summary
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
- `/faber-puppy-check` — *"Help me with first-30-days puppy checklist. Ask me the quick questions first."*
- `/faber-puppy-check` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-puppy-check` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
