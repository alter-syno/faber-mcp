---
name: faber-rate-calc
description: Computes your real sustainable minimum rate from target take-home income, non-billable admin time, taxes, healthcare/PTO, and overhead. Part of Faber Freelance (Work).
---

# True Freelance Hourly, Day & Project Rate Calculator (`faber-rate-calc`)

> **Suite:** Faber Freelance · **Category:** Work · **Standards:** Exact billable-utilization rate math, written change-order boundaries, non-legal contract/tax-reserve hygiene (`[VERIFY]` local tax law).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Computes your real sustainable minimum rate from target take-home income, non-billable admin time, taxes, healthcare/PTO, and overhead.

- **Target audience:** independent developers, designers, writers, consultants, and small agencies running profitable retainers, scopes, rates, and clean handoffs.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for True Freelance Hourly, Day & Project Rate Calculator:
1. Target annual net take-home income & currency: ____
2. Realistic billable hours/week (typically **20–25 hrs**, NOT 40!): ____
3. Estimated tax rate (`[VERIFY]` local CPA) + annual overhead (software, laptop, insurance): ____
4. Paid vacation/sick weeks desired (e.g. 4 weeks): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target annual net take-home income & currency | Required before finalizing | Ask once if missing |
| 2 | Realistic billable hours/week (typically **20–25 hrs**, NOT 40!) | Required before finalizing | Ask once if missing |
| 3 | Estimated tax rate (`[VERIFY]` local CPA) + annual overhead (software, laptop, insurance) | Required before finalizing | Ask once if missing |
| 4 | Paid vacation/sick weeks desired (e.g. 4 weeks) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **The 40-Hour Myth** | Solo freelancers spend **35–50%** of work time on sales, invoicing, admin, learning, and gaps — divide annual gross need by **`~1,000–1,200 billable hours/year`**, NOT `2,080`! | Verify online / official primary source when live |
| **Exact Formula** | `Min Hourly Rate = (Target Net ÷ (1 - Tax%) + Annual Overhead) ÷ Billable Hours/Yr` — add `15–25%` project risk buffer for fixed-bid quotes | Verify online / official primary source when live |
| **Anchor to Value Where Clear** | For fixed-scope projects with clear client ROI, quote fixed milestone pricing rather than punishing yourself for working fast | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Dividing desired salary by 2,080 hours and earning less than minimum wage after taxes and non-billable admin.
2. **Avoid:** Quoting fixed-price projects with zero revision cap or risk buffer.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (The 40-Hour Myth) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Dividing desired salary by 2,080 hours and earning less than minimum wage after taxes and ).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### True Freelance Hourly, Day & Project Rate Calculator — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-freelance` when the user's request shifts to another task inside Faber Freelance.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-rate-calc` — *"Help me with true freelance hourly, day & project rate calculator. Ask me the quick interactive questions first."*
- `/faber-rate-calc` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-rate-calc` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
