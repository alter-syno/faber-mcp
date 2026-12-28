---
name: faber-rent-yield
description: Evaluates rental properties honestly using gross/net yield, vacancy loss, HOA, taxes, insurance, maintenance reserve, cap rate, and cash-on-cash return. Part of Faber Realty (Property).
---

# Rental Cashflow, Yield & Cap-Rate Calc (`faber-rent-yield`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Evaluates rental properties honestly using gross/net yield, vacancy loss, HOA, taxes, insurance, maintenance reserve, cap rate, and cash-on-cash return.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Rental Cashflow, Yield & Cap-Rate Calc:
1. Purchase price + closing/reno cost: ____
2. Expected monthly rent: ____
3. Monthly expenses (HOA, tax, ins, mgmt): ____
4. Loan terms (if financed): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Purchase price + closing/reno cost | Required before finalizing | Ask once if missing |
| 2 | Expected monthly rent | Required before finalizing | Ask once if missing |
| 3 | Monthly expenses (HOA, tax, ins, mgmt) | Required before finalizing | Ask once if missing |
| 4 | Loan terms (if financed) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Gross Rental Yield** | (Annual Rent ÷ Purchase Price) × 100 | Verify locally when critical |
| **NOI (Annual)** | Effective Gross Rent (after vacancy) − Operating Expenses | Verify locally when critical |
| **Cap Rate** | (NOI ÷ Total All-In Property Cost) × 100 | Verify locally when critical |
| **Cash-on-Cash Return** | (Annual Pre-Tax Cashflow ÷ Total Cash Invested) × 100 | Verify locally when critical |
| **Monthly Cashflow** | Monthly Rent − Vacancy − OpEx − Debt Service (P&I) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Bragging about 'gross yield' while ignoring HOA dues, vacancy months, repairs, and income tax.
2. **Avoid:** Assuming 100% occupancy 12 months/year every single year.
3. **Avoid:** Skipping appliance/AC/roof CapEx reserves makes a cash-positive property turn negative in year 3.
4. **Avoid:** Using developer's optimistic 'guaranteed rent' brochure instead of real nearby comparable listings.

## 7. Pre-Answer Action Checklist

- [ ] Verify realistic rent using 3–5 comparable active rentals within the same building/area.
- [ ] Include ALL upfront cash: down payment, taxes, transfer/closing fees, furniture, initial reno.
- [ ] Subtract vacancy (5–10%), maintenance/CapEx (5–10%), HOA, tax, insurance, management fee.
- [ ] Stress-test interest rate +1–2% and 2 months extra vacancy.
- [ ] Compare net yield/cash-on-cash against low-risk bonds/savings benchmarks.

## 8. Compact Output Template

```markdown
### Rental Cashflow, Yield & Cap-Rate Calc — Summary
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
- `/faber-rent-yield` — *"Help me with rental cashflow, yield & cap-rate calc. Ask me the quick questions first."*
- `/faber-rent-yield` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-rent-yield` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
