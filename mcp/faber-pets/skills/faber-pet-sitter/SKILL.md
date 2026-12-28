---
name: faber-pet-sitter
description: Generates a clear, printable emergency and daily-care instruction sheet for pet sitters, boarding staff, or family helpers. Part of Faber Pets (Pets).
---

# One-Page Pet Sitter Handoff Sheet (`faber-pet-sitter`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Generates a clear, printable emergency and daily-care instruction sheet for pet sitters, boarding staff, or family helpers.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for One-Page Pet Sitter Handoff Sheet:
1. Pet name(s), species, quirks: ____
2. Exact feeding & medication schedule: ____
3. Primary vet + 24/7 ER clinic info: ____
4. Authorized spending limit & emergency contact: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Pet name(s), species, quirks | Required before finalizing | Ask once if missing |
| 2 | Exact feeding & medication schedule | Required before finalizing | Ask once if missing |
| 3 | Primary vet + 24/7 ER clinic info | Required before finalizing | Ask once if missing |
| 4 | Authorized spending limit & emergency contact | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Top Header** | Owner phone · Backup contact · Vet + 24h ER address/phone | Verify locally when critical |
| **Meds Box** | Drug name · exact dose · time · method · missed-dose note | Verify locally when critical |
| **Feeding Box** | Exact scoop/grams · times · forbidden foods · water refresh | Verify locally when critical |
| **Walk/Escape Note** | Harness fit · triggers (dogs/bikes/loud noises) · door-bolt habits | Verify locally when critical |
| **Update Cadence** | Daily photo/check-in time expected | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Writing 'feed about a handful' instead of exact grams/measuring scoop causes stomach upset.
2. **Avoid:** Forgetting to leave signed vet-treatment authorization and spending cap delays emergency care.
3. **Avoid:** Not listing hiding spots (under beds, closets) for shy cats.
4. **Avoid:** Hiding spare keys or med storage location until you're already in the air.

## 7. Pre-Answer Action Checklist

- [ ] Place emergency contacts, vet address, and spending authorization at top of sheet.
- [ ] Pre-portion medications and label AM/PM clearly.
- [ ] Note quirks, fears, favorite toys, and known escape behaviors.
- [ ] Leave extra food, waste bags, carrier accessible, and Wi-Fi/door codes privately.
- [ ] Confirm sitter did a quick walk-through BEFORE departure.

## 8. Compact Output Template

```markdown
### One-Page Pet Sitter Handoff Sheet — Summary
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
- `/faber-pet-sitter` — *"Help me with one-page pet sitter handoff sheet. Ask me the quick questions first."*
- `/faber-pet-sitter` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-sitter` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
