---
name: faber-child-proof
description: Audits home safety hazards from a toddler's eye level (choking, tipping furniture, cords, chemicals, water, burns, windows, stairs). Part of Faber Parent (Parenting).
---

# Room-by-Room Child-Proofing Check (`faber-child-proof`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Audits home safety hazards from a toddler's eye level (choking, tipping furniture, cords, chemicals, water, burns, windows, stairs).

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Room-by-Room Child-Proofing Check:
1. Child's age / mobility (rolling / crawling / walking / climbing): ____
2. Home layout (stairs / balcony / pool / pets): ____
3. Rooms to inspect: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Child's age / mobility (rolling / crawling / walking / climbing) | Required before finalizing | Ask once if missing |
| 2 | Home layout (stairs / balcony / pool / pets) | Required before finalizing | Ask once if missing |
| 3 | Rooms to inspect | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Choke Test** | Objects fitting inside a toilet-paper tube (~3.2 cm dia) = choke hazard | Verify locally when critical |
| **Water Heater Safe** | ≤49 °C (120 °F) helps prevent instant scald burns | Verify locally when critical |
| **Stair Gates** | Hardware-mounted at TOP of stairs (never pressure-only at top!) | Verify locally when critical |
| **Furniture Anchor** | Strap bookcases, dressers & flat TVs directly into wall studs | Verify locally when critical |
| **Button Batteries** | KEEP STRICTLY LOCKED (life-threatening internal burns if swallowed!) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Using pressure-mounted baby gates at the TOP of stairs — a leaning toddler can push them right over.
2. **Avoid:** Forgetting low-level drawers containing button batteries, coins, magnets, or laundry pods.
3. **Avoid:** Leaving dangling appliance/kettle cords or blind cords within grabbing reach.
4. **Avoid:** Inspecting only while standing tall instead of crawling down at kid eye level.

## 7. Pre-Answer Action Checklist

- [ ] Get down on hands & knees and scan every room at toddler eye level.
- [ ] Lock medications, cleaners, alcohol, laundry pods, and button batteries high & latched.
- [ ] Anchor tall dressers, shelves, and TVs; install corner bumpers on sharp glass/tables.
- [ ] Secure stairs (hardware gate at top), balconies/windows (locks/guards), and outlets.
- [ ] Never leave standing buckets, tubs, or pools unsupervised even for 10 seconds.

## 8. Compact Output Template

```markdown
### Room-by-Room Child-Proofing Check — Summary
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
- **Related suite router:** Return to `faber-parent` when the user's request shifts to another task inside Faber Parent.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-child-proof` — *"Help me with room-by-room child-proofing check. Ask me the quick questions first."*
- `/faber-child-proof` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-child-proof` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
