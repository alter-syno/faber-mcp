---
name: faber-tenant-screen
description: Creates an objective, consistent, non-discriminatory rental screening scorecard, reference-call questions, and move-in condition inventory. Part of Faber Realty (Property).
---

# Fair Tenant Checklist & Move-In Log (`faber-tenant-screen`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates an objective, consistent, non-discriminatory rental screening scorecard, reference-call questions, and move-in condition inventory.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Fair Tenant Checklist & Move-In Log:
1. Property type & monthly rent: ____
2. Jurisdiction/fair-housing context: ____
3. Deposit & lease duration: ____
4. Pet/smoking rules: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Property type & monthly rent | Required before finalizing | Ask once if missing |
| 2 | Jurisdiction/fair-housing context | Required before finalizing | Ask once if missing |
| 3 | Deposit & lease duration | Required before finalizing | Ask once if missing |
| 4 | Pet/smoking rules | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Income Ratio** | Common rule: verifiable monthly income ≥ 3× monthly rent | Verify locally when critical |
| **Reference Check** | Verify landlord identity (tax/property record) before trusting reference | Verify locally when critical |
| **Deposit Accounting** | Separate ledger; return itemized per local statutory deadline | Verify locally when critical |
| **Move-In Inventory** | Meter readings + keys count + room-by-room condition photos + signatures | Verify locally when critical |
| **Written Criteria** | Income, rental history, identity, lease-term fit — applied identically | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Skipping written objective criteria opens legal risk of unfair/inconsistent decisions.
2. **Avoid:** Accepting edited PDF bank statements/payslips without basic verification.
3. **Avoid:** Storing applicant government IDs in public folders or unencrypted chat threads.
4. **Avoid:** Forgetting to record starting electric/water meter readings on handover day.

## 7. Pre-Answer Action Checklist

- [ ] Publish objective written screening rules and lease terms upfront.
- [ ] Score every applicant consistently using the same checklist.
- [ ] Confirm move-in payment clears completely before handing over keys.
- [ ] Complete signed move-in inspection with timestamped photos & meter readings.
- [ ] Secure or delete rejected applicants' personal documents per privacy law.

## 8. Compact Output Template

```markdown
### Fair Tenant Checklist & Move-In Log — Summary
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
- `/faber-tenant-screen` — *"Help me with fair tenant checklist & move-in log. Ask me the quick questions first."*
- `/faber-tenant-screen` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-tenant-screen` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
