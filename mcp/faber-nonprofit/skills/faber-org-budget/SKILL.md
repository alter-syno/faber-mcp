---
name: faber-org-budget
description: Builds transparent annual or project budgets separating restricted vs unrestricted funds, direct program vs admin costs, and cash reserves. Part of Faber Nonprofit (Community).
---

# Program vs Admin Nonprofit Budget (`faber-org-budget`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds transparent annual or project budgets separating restricted vs unrestricted funds, direct program vs admin costs, and cash reserves.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Program vs Admin Nonprofit Budget:
1. Income sources (grants / donations / fees): ____
2. Programs/activities planned: ____
3. Fixed admin/tool costs: ____
4. Period (project / annual): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Income sources (grants / donations / fees) | Required before finalizing | Ask once if missing |
| 2 | Programs/activities planned | Required before finalizing | Ask once if missing |
| 3 | Fixed admin/tool costs | Required before finalizing | Ask once if missing |
| 4 | Period (project / annual) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Fund Split** | Restricted (grant-specific) vs Unrestricted (general operations) | Verify locally when critical |
| **Cost Categories** | Direct Program · Admin/Ops · Fundraising (shown separately) | Verify locally when critical |
| **Variance Alert** | Flag any line item >10% over/under budget early | Verify locally when critical |
| **Reserve Target** | Build 3–6 mo core operating reserve when feasible | Verify locally when critical |
| **Dual Control** | 2-person approval/review on disbursements where possible | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Lumping restricted grant money into general spending cash (creates breach-of-grant crises!).
2. **Avoid:** Pretending admin/accounting/internet costs are 0% (underfunding real operations burns out teams).
3. **Avoid:** Forgetting unbudgeted taxes, bank fees, delivery, and contingency buffer.
4. **Avoid:** Updating the budget only once a year instead of monthly actuals review.

## 7. Pre-Answer Action Checklist

- [ ] List every income source with Realistic / Committed / Pending status.
- [ ] Tag every income & expense line as Restricted or Unrestricted.
- [ ] Separate Direct Program, Admin/Overhead, and Fundraising columns.
- [ ] Add 5–10% contingency line + monthly Budget-vs-Actual tracking tab.
- [ ] Keep digital receipt copies matched to every disbursement row.

## 8. Compact Output Template

```markdown
### Program vs Admin Nonprofit Budget — Summary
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
- **Related suite router:** Return to `faber-nonprofit` when the user's request shifts to another task inside Faber Nonprofit.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-org-budget` — *"Help me with program vs admin nonprofit budget. Ask me the quick questions first."*
- `/faber-org-budget` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-org-budget` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
