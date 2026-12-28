---
name: faber-mortgage-cmp
description: Compares fixed vs floating rates, loan tenors (10/15/20/30 yr), total interest paid, upfront fees, and extra-principal payoff savings. Part of Faber Realty (Property).
---

# Mortgage Amortization & Payoff Compare (`faber-mortgage-cmp`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Compares fixed vs floating rates, loan tenors (10/15/20/30 yr), total interest paid, upfront fees, and extra-principal payoff savings.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Mortgage Amortization & Payoff Compare:
1. Loan principal & currency: ____
2. Interest rate(s) & fixed-period length: ____
3. Loan term (years): ____
4. Any extra monthly/annual payment: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Loan principal & currency | Required before finalizing | Ask once if missing |
| 2 | Interest rate(s) & fixed-period length | Required before finalizing | Ask once if missing |
| 3 | Loan term (years) | Required before finalizing | Ask once if missing |
| 4 | Any extra monthly/annual payment | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Monthly Payment (P&I)** | P × [r(1+r)^n] ÷ [(1+r)^n − 1] | Verify locally when critical |
| **Total Interest Paid** | (Monthly Payment × n) − Principal | Verify locally when critical |
| **DTI Safe Cap** | Keep total housing payment (P&I+tax+HOA+ins) ≤28–30% of net/gross per policy | Verify locally when critical |
| **Repricing Risk** | Model payment jump at +2% / +3% after fixed period ends | Verify locally when critical |
| **Prepayment Check** | Verify zero/low prepayment penalty before planning lump-sum payoffs | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Choosing a 30-year loan purely for the lowest monthly payment without seeing total interest often exceeds the principal.
2. **Avoid:** Comparing only headline promo rates while ignoring appraisal, MRI, fire-insurance, and processing fees.
3. **Avoid:** Ignoring fixed-to-floating reset shock after year 3 or year 5.
4. **Avoid:** Draining your entire emergency fund into a down payment before closing.

## 7. Pre-Answer Action Checklist

- [ ] Compute true monthly housing cost: P&I + property tax + HOA + MRI + fire insurance.
- [ ] Compare total interest paid across 2–3 tenor/rate scenarios side by side.
- [ ] Stress-test repricing at +2% above initial promo rate.
- [ ] Check exact prepayment/early-redemption penalty clauses in writing.
- [ ] Keep 3–6 months emergency cash untouched after down payment + closing costs.

## 8. Compact Output Template

```markdown
### Mortgage Amortization & Payoff Compare — Summary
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
- `/faber-mortgage-cmp` — *"Help me with mortgage amortization & payoff compare. Ask me the quick questions first."*
- `/faber-mortgage-cmp` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-mortgage-cmp` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
