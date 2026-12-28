---
name: faber-pet-budget
description: Builds a transparent monthly and annual pet budget covering food, preventives, grooming, vaccines, licensing, and vet emergency savings. Part of Faber Pets (Pets).
---

# Monthly Pet Cost & Emergency Fund Plan (`faber-pet-budget`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a transparent monthly and annual pet budget covering food, preventives, grooming, vaccines, licensing, and vet emergency savings.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Monthly Pet Cost & Emergency Fund Plan:
1. Species, size, age: ____
2. Currency / country: ____
3. Grooming frequency (DIY vs salon): ____
4. Insurance vs self-insured emergency fund: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Species, size, age | Required before finalizing | Ask once if missing |
| 2 | Currency / country | Required before finalizing | Ask once if missing |
| 3 | Grooming frequency (DIY vs salon) | Required before finalizing | Ask once if missing |
| 4 | Insurance vs self-insured emergency fund | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Recurring Core** | Food + treats + litter/bags + monthly parasite preventives | Verify locally when critical |
| **Annual Baseline** | Wellness exam + core boosters + dental cleaning reserve | Verify locally when critical |
| **Emergency Sinking Fund** | Dedicated monthly transfer (target 1 major ER event covered) | Verify locally when critical |
| **Cost Drivers** | Giant breeds & senior pets carry higher food + med costs | Verify locally when critical |
| **Setup One-Time** | Spay/neuter, microchip, crate, bowls, leash, carrier | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Budgeting only for food ignores annual vaccines, preventives, grooming, and surprise vet bills.
2. **Avoid:** Skipping heartworm/tick prevention to 'save money' risks severe costly illnesses.
3. **Avoid:** Ignoring pet-insurance waiting periods and pre-existing condition exclusions.
4. **Avoid:** Not planning a small monthly senior-care buffer before age 7+.

## 7. Pre-Answer Action Checklist

- [ ] Separate one-time setup costs from recurring monthly expenses.
- [ ] Include parasite prevention and annual vet wellness in baseline.
- [ ] Set up an automatic monthly vet-emergency savings bucket.
- [ ] Compare annual cost of buying bulk quality food (stored airtight) vs small bags.
- [ ] Review budget annually as pet ages.

## 8. Compact Output Template

```markdown
### Monthly Pet Cost & Emergency Fund Plan — Summary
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
- `/faber-pet-budget` — *"Help me with monthly pet cost & emergency fund plan. Ask me the quick questions first."*
- `/faber-pet-budget` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-budget` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
