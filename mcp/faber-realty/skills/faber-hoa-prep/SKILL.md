---
name: faber-hoa-prep
description: Organizes condo/subdivision renovation permits, contractor gate passes, work-hour rules, refundable bond checks, and neighbor notices. Part of Faber Realty (Property).
---

# Condo / HOA Renovation Permit Prep (`faber-hoa-prep`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Organizes condo/subdivision renovation permits, contractor gate passes, work-hour rules, refundable bond checks, and neighbor notices.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Condo / HOA Renovation Permit Prep:
1. Property type (condo / gated subdivision / townhome): ____
2. Scope of work (minor paint vs structural/plumbing): ____
3. Expected start/end dates: ____
4. Contractor crew size: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Property type (condo / gated subdivision / townhome) | Required before finalizing | Ask once if missing |
| 2 | Scope of work (minor paint vs structural/plumbing) | Required before finalizing | Ask once if missing |
| 3 | Expected start/end dates | Required before finalizing | Ask once if missing |
| 4 | Contractor crew size | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Lead Time** | Submit admin packets 2–4 weeks before planned start date | Verify locally when critical |
| **Work Hours** | Typical noisy work: Mon–Fri 9:00–17:00 (verify exact building rule) | Verify locally when critical |
| **Common Docs** | Plans/layout · Contractor IDs · Liability/CGL cert · Construction bond | Verify locally when critical |
| **Elevator / Hall** | Protect common floors/elevators with plywood/foam padding | Verify locally when critical |
| **Neighbor Notice** | Give 3–7 days polite written notice with direct contact # for issues | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Assuming 'it's my unit' means you can cut concrete beams, move sprinklers, or alter wet-wall plumbing without admin sign-off.
2. **Avoid:** Letting contractors haul rubble without debris-disposal permits or elevator booking causes hefty fines.
3. **Avoid:** Forgetting to photograph hallway/elevator condition before start risks losing your construction bond.
4. **Avoid:** Missing quiet-hour limits results in stopped work and forfeited day-rates.

## 7. Pre-Answer Action Checklist

- [ ] Get current HOA/PMO renovation guidelines, fee list, and refundable bond terms.
- [ ] Prepare scope, simple plan drawing, worker ID roster, and work schedule.
- [ ] Verify whether structural/electrical/plumbing changes need licensed engineer sign-off or city permit.
- [ ] Confirm elevator padding, debris hauling route, and daily sign-in gate passes.
- [ ] Send short courteous notice to adjacent neighbors + log post-work bond-refund inspection.

## 8. Compact Output Template

```markdown
### Condo / HOA Renovation Permit Prep — Summary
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
- `/faber-hoa-prep` — *"Help me with condo / hoa renovation permit prep. Ask me the quick questions first."*
- `/faber-hoa-prep` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-hoa-prep` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
