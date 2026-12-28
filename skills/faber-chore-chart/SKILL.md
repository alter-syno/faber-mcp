---
name: faber-chore-chart
description: Builds a simple, fair, age-appropriate household chore system that builds competence without turning home into a battlefield. Part of Faber Parent (Parenting).
---

# Age-Based Chore & Responsibility Chart (`faber-chore-chart`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a simple, fair, age-appropriate household chore system that builds competence without turning home into a battlefield.

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Age-Based Chore & Responsibility Chart:
1. Kids' ages: ____
2. Household priorities: ____
3. Allowance-linked vs family-team model: ____
4. Weekly schedule: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Kids' ages | Required before finalizing | Ask once if missing |
| 2 | Household priorities | Required before finalizing | Ask once if missing |
| 3 | Allowance-linked vs family-team model | Required before finalizing | Ask once if missing |
| 4 | Weekly schedule | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Ages 3–5** | Pick up toys, put dirty clothes in hamper, wipe low spills | Verify locally when critical |
| **Ages 6–8** | Set/clear table, feed pet, sweep small area, fold socks | Verify locally when critical |
| **Ages 9–12** | Dishes/dishwasher, laundry sorting, take out trash, pack lunch | Verify locally when critical |
| **Ages 13+** | Cook 1 simple meal/wk, full laundry cycle, bathroom wipe-down | Verify locally when critical |
| **Chart Cap** | Max 3–5 clear visible daily tasks per kid (avoid clutter) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Re-doing a kid's imperfect chore right in front of them kills motivation immediately.
2. **Avoid:** Creating a 25-row color-coded chart nobody updates past day 3.
3. **Avoid:** Vague instructions like 'clean your room' instead of concrete steps ('floor clear, clothes in hamper').
4. **Avoid:** Using chores exclusively as angry punishments.

## 7. Pre-Answer Action Checklist

- [ ] Match tasks realistically to motor skill & height.
- [ ] Split daily family-team basics from optional extra-earning jobs.
- [ ] Demonstrate the task once together ('show → do together → solo').
- [ ] Use specific 'done looks like...' definitions.
- [ ] Keep chart visible (fridge/wall) and review calmly each weekend.

## 8. Compact Output Template

```markdown
### Age-Based Chore & Responsibility Chart — Summary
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
- `/faber-chore-chart` — *"Help me with age-based chore & responsibility chart. Ask me the quick questions first."*
- `/faber-chore-chart` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-chore-chart` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
