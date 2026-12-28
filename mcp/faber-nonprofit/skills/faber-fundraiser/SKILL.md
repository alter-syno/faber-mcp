---
name: faber-fundraiser
description: Plans realistic crowdfunding or community fundraising drives with net-goal math, milestones, promotion calendar, and public transparency logs. Part of Faber Nonprofit (Community).
---

# Community Fundraiser Campaign Plan (`faber-fundraiser`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans realistic crowdfunding or community fundraising drives with net-goal math, milestones, promotion calendar, and public transparency logs.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Community Fundraiser Campaign Plan:
1. Cause & target NET amount: ____
2. Format (online drive / bake sale / benefit gig / raffle): ____
3. Campaign length (days/weeks): ____
4. Platform fees / event costs: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Cause & target NET amount | Required before finalizing | Ask once if missing |
| 2 | Format (online drive / bake sale / benefit gig / raffle) | Required before finalizing | Ask once if missing |
| 3 | Campaign length (days/weeks) | Required before finalizing | Ask once if missing |
| 4 | Platform fees / event costs | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Gross Target** | (Net Needed + Fixed Costs) ÷ (1 − Platform/Payment Fee %) | Verify locally when critical |
| **Momentum Rule** | Secure 25–30% in 'seed pledges' before public launch day | Verify locally when critical |
| **Cadence** | Launch → 25%/50%/75% progress updates → Final 48h push → Liquidation | Verify locally when critical |
| **Transparency Log** | Public dated tally of funds received + exact allocation receipts | Verify locally when critical |
| **Donor Care** | Acknowledge every gift within 24–48 h | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Setting a target that forgets payment/platform fees (3–5%) or event expenses.
2. **Avoid:** Launching cold to 0% with zero warm seed supporters makes campaigns stall.
3. **Avoid:** Never posting a final disbursement/receipt update kills repeat trust permanently.
4. **Avoid:** Using personal unseparated bank accounts without a co-sign/audit log.

## 7. Pre-Answer Action Checklist

- [ ] Confirm legal permits/registrations required for public solicitation or raffles.
- [ ] Compute true Gross Target including fees, prizes, and logistics.
- [ ] Lock 25–30% warm seed commitments before going public.
- [ ] Schedule clear weekly progress posts + strict cutoff date.
- [ ] Publish verified final tally, receipts/liquidation summary, and thank-yous within 7–14 days.

## 8. Compact Output Template

```markdown
### Community Fundraiser Campaign Plan — Summary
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
- `/faber-fundraiser` — *"Help me with community fundraiser campaign plan. Ask me the quick questions first."*
- `/faber-fundraiser` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-fundraiser` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
