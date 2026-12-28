---
name: faber-contractor-vet
description: Normalizes 2–4 contractor bids side-by-side so apples-to-apples pricing, licenses, warranties, and red flags pop out immediately. Part of Faber Realty (Property).
---

# Contractor Bid Comparison & Vetting (`faber-contractor-vet`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Normalizes 2–4 contractor bids side-by-side so apples-to-apples pricing, licenses, warranties, and red flags pop out immediately.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Contractor Bid Comparison & Vetting:
1. Project type & size: ____
2. 2–4 contractor quotes/details: ____
3. Location/jurisdiction: ____
4. Target start date: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Project type & size | Required before finalizing | Ask once if missing |
| 2 | 2–4 contractor quotes/details | Required before finalizing | Ask once if missing |
| 3 | Location/jurisdiction | Required before finalizing | Ask once if missing |
| 4 | Target start date | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Bid Spread Alert** | Quote >25–30% below median often omits items or uses substandard labor | Verify locally when critical |
| **Min Bids** | Collect 3 itemized written quotes against the SAME scope sheet | Verify locally when critical |
| **References** | Ask for 2 recent completed jobs (last 12 mo) + call them | Verify locally when critical |
| **Warranty Baseline** | Written workmanship warranty (commonly 6–24 mo) + manufacturer certs | Verify locally when critical |
| **Contract Must-Haves** | Legal name, ID/license, timeline, daily hours, cleanup, dispute clause | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Automatically picking the lowest lump-sum bid that hides allowances and excludes hauling/permits.
2. **Avoid:** Paying a contractor in cash to personal accounts with zero written contract or receipts.
3. **Avoid:** No written daily cleanup or site-damage responsibility clause.
4. **Avoid:** Starting demolition before permits/HOA clearance are approved.

## 7. Pre-Answer Action Checklist

- [ ] Send the exact same written scope/BOQ to all 3 bidders.
- [ ] Normalize missing items into a comparison matrix (materials, labor, permits, cleanup, warranty).
- [ ] Verify business registration, license, liability insurance, and 2 recent client references.
- [ ] Ask who supervises daily on site and how delays/rain days are communicated.
- [ ] Walk through written contract & milestone schedule before signing.

## 8. Compact Output Template

```markdown
### Contractor Bid Comparison & Vetting — Summary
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
- `/faber-contractor-vet` — *"Help me with contractor bid comparison & vetting. Ask me the quick questions first."*
- `/faber-contractor-vet` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-contractor-vet` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
