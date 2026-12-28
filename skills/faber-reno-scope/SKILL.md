---
name: faber-reno-scope
description: Turns vague renovation wishes into a structured Bill of Quantities (BOQ), exclusions list, milestone payment schedule, and change-order rule. Part of Faber Realty (Property).
---

# Renovation Scope, BOQ & Milestones (`faber-reno-scope`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Turns vague renovation wishes into a structured Bill of Quantities (BOQ), exclusions list, milestone payment schedule, and change-order rule.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Renovation Scope, BOQ & Milestones:
1. Room(s) & floor area (m² or sq ft): ____
2. Must-have vs nice-to-have upgrades: ____
3. Target budget & currency: ____
4. Timeline & live-in vs vacant: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Room(s) & floor area (m² or sq ft) | Required before finalizing | Ask once if missing |
| 2 | Must-have vs nice-to-have upgrades | Required before finalizing | Ask once if missing |
| 3 | Target budget & currency | Required before finalizing | Ask once if missing |
| 4 | Timeline & live-in vs vacant | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Contingency Buffer** | 10% cosmetic · 15–20% older structures/plumbing/electrical | Verify locally when critical |
| **Milestone Schedule** | e.g. 20% deposit · 25% demo/rough-in · 25% walls/tile · 20% fixtures · 10% punchlist | Verify locally when critical |
| **Scope Line Items** | Material spec + brand/grade + quantity + unit + labor + disposal | Verify locally when critical |
| **Change-Order Rule** | Written cost + timeline impact signed BEFORE extra work starts | Verify locally when critical |
| **Retention Holdback** | Hold final 5–10% until snag/punchlist items pass inspection | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Paying 50–70% upfront before materials arrive on site leaves you zero leverage if work stalls.
2. **Avoid:** Writing vague specs like 'nice bathroom tiles' lets contractors substitute cheapest builder-grade stock.
3. **Avoid:** Forgetting haul-away, scaffolding, permit fees, and final deep-cleaning in budget totals.
4. **Avoid:** Approving verbal 'small add-ons' mid-project that silently blow budget by 30%.

## 7. Pre-Answer Action Checklist

- [ ] List exact deliverables by room, plus explicit 'NOT included' exclusions.
- [ ] Specify material owner (owner-supplied vs contractor-supplied) for every finish.
- [ ] Define written milestone inspection criteria BEFORE releasing each payment.
- [ ] Keep 15% contingency untouched until walls are open and rough-in finishes.
- [ ] Require written signed change orders for any scope/price change.

## 8. Compact Output Template

```markdown
### Renovation Scope, BOQ & Milestones — Summary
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
- `/faber-reno-scope` — *"Help me with renovation scope, boq & milestones. Ask me the quick questions first."*
- `/faber-reno-scope` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-reno-scope` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
