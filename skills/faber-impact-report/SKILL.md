---
name: faber-impact-report
description: Turns real verified program data, finances, and beneficiary stories into an honest, scannable donor/community impact report. Part of Faber Nonprofit (Community).
---

# Annual & Project Impact Report Outline (`faber-impact-report`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Turns real verified program data, finances, and beneficiary stories into an honest, scannable donor/community impact report.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Annual & Project Impact Report Outline:
1. Reporting period: ____
2. Verified output/outcome metrics: ____
3. Financial totals (income vs spend): ____
4. 1–3 consented stories + challenges: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Reporting period | Required before finalizing | Ask once if missing |
| 2 | Verified output/outcome metrics | Required before finalizing | Ask once if missing |
| 3 | Financial totals (income vs spend) | Required before finalizing | Ask once if missing |
| 4 | 1–3 consented stories + challenges | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Balance** | Combine hard verified numbers + 1–2 respectful human stories + lessons learned | Verify locally when critical |
| **Transparency** | Show funds raised vs spent (Program / Admin / Fundraising) | Verify locally when critical |
| **Period Compare** | Compare against goal or prior year where data exists | Verify locally when critical |
| **Consent Rule** | Written photo/story consent required (parent/guardian for minors) | Verify locally when critical |
| **Length** | 1–2 pages digital summary OR 6–10 tight visual pages annual | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Only showing shiny successes and hiding delays/lessons learned erodes donor trust.
2. **Avoid:** Publishing unconsented photos of vulnerable families or children.
3. **Avoid:** Highlighting raw activity counts with zero link to actual community change.
4. **Avoid:** Burying financial summary totals in unreadable prose.

## 7. Pre-Answer Action Checklist

- [ ] Verify every number against attendance sheets, receipts, and bank records.
- [ ] Confirm written consent for every name, quote, or photo included.
- [ ] Include 3–5 headline metrics, clear financial pie/table, and honest 'what we'll improve'.
- [ ] Credit partners, volunteers, and donors accurately (check spelling!).
- [ ] Add simple contact & next-year roadmap CTA.

## 8. Compact Output Template

```markdown
### Annual & Project Impact Report Outline — Summary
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
- `/faber-impact-report` — *"Help me with annual & project impact report outline. Ask me the quick questions first."*
- `/faber-impact-report` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-impact-report` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
