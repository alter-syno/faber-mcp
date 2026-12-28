---
name: faber-donor-pitch
description: Drafts concise, human sponsorship and donor letters with concrete impact tiers, authentic ask, and easy next steps — zero guilt-trip filler. Part of Faber Nonprofit (Community).
---

# Sponsor & Donor Outreach Letters (`faber-donor-pitch`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Drafts concise, human sponsorship and donor letters with concrete impact tiers, authentic ask, and easy next steps — zero guilt-trip filler.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Sponsor & Donor Outreach Letters:
1. Recipient type (local business / foundation / individual / alumni): ____
2. Program/event & exact goal: ____
3. Sponsorship tiers or target amount: ____
4. Real org credentials: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Recipient type (local business / foundation / individual / alumni) | Required before finalizing | Ask once if missing |
| 2 | Program/event & exact goal | Required before finalizing | Ask once if missing |
| 3 | Sponsorship tiers or target amount | Required before finalizing | Ask once if missing |
| 4 | Real org credentials | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Email Length** | 180–280 words max (hook → specific need → impact → clear ask) | Verify locally when critical |
| **Impact Tie** | Translate amount to tangible unit (e.g. '₱1,500 = 1 student kit') | Verify locally when critical |
| **Tier Structure** | 3 clean realistic tiers (Bronze/Silver/Gold or Partner/Supporter/Friend) | Verify locally when critical |
| **Recognition** | Clear realistic perks (logo, impact report, tax receipt if qualified) | Verify locally when critical |
| **Follow-Up** | Polite single follow-up 7–10 days later; graceful thank-you regardless | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Writing 'we are humbly knocking on your generous heart' clichés for 5 paragraphs before stating what you do.
2. **Avoid:** Asking vague 'any amount will help' with zero concrete project cost or accountability.
3. **Avoid:** Promising tax-deductible receipts if the org is NOT actually registered/qualified for them.
4. **Avoid:** Sending one identical BCC blast without personalizing the sponsor's actual connection.

## 7. Pre-Answer Action Checklist

- [ ] Lead in sentence 1–2 with who you help and the concrete project outcome.
- [ ] Show exact verified cost per unit or total target with transparent accounting.
- [ ] Include 3 clear sponsorship/giving options + one easy CTA (reply / short call / link).
- [ ] Attach or link a crisp 1-page brief (no heavy 15 MB PDFs).
- [ ] Plan thank-you receipt + post-event impact photo/summary update.

## 8. Compact Output Template

```markdown
### Sponsor & Donor Outreach Letters — Summary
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
- `/faber-donor-pitch` — *"Help me with sponsor & donor outreach letters. Ask me the quick questions first."*
- `/faber-donor-pitch` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-donor-pitch` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
