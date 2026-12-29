---
name: faber-supplier-vet
description: Compares 2–4 suppliers on landed unit cost, MOQ, payment terms, defect returns, and backup reliability. Part of Faber Local Biz (Work).
---

# Wholesale Supplier & Vendor Comparison Sheet (`faber-supplier-vet`)

> **Suite:** Faber Local Biz · **Category:** Work · **Standards:** Exact margin vs markup math, daily cash-box reconciliation, verified local permit checklists (`[VERIFY]` LGU/DTI/BIR), honest customer service.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Compares 2–4 suppliers on landed unit cost, MOQ, payment terms, defect returns, and backup reliability.

- **Target audience:** sari-sari store owners, home bakers, salon/barbershop owners, market stalls, and small online sellers running practical daily shop ops.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Wholesale Supplier & Vendor Comparison Sheet:
1. Products/raw materials needed & monthly volume: ____
2. Supplier quotes/terms (2–4 options): ____
3. Delivery/pickup distance & cashflow terms: ____
4. Biggest reliability risk: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Products/raw materials needed & monthly volume | Required before finalizing | Ask once if missing |
| 2 | Supplier quotes/terms (2–4 options) | Required before finalizing | Ask once if missing |
| 3 | Delivery/pickup distance & cashflow terms | Required before finalizing | Ask once if missing |
| 4 | Biggest reliability risk | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Landed Cost Comparison** | Compare `(Wholesale Price + Delivery/Transport Fee) ÷ Usable Units` — a cheaper supplier far away can cost more landed | Verify online / official primary source when live |
| **Backup Supplier Rule** | Never depend 100% on one supplier for your #1 core ingredient/SKU — qualify a backup before peak season | Verify online / official primary source when live |
| **Small Test Order** | Inspect quality, weight accuracy, and expiry dates on a small trial batch before bulk prepayment | Verify online / official primary source when live |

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

1. **Avoid:** Wiring a large bulk deposit to an unverified Facebook wholesale page without checking physical legitimacy.
2. **Avoid:** Ignoring MOQ spoilage on perishable bulk deals.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Landed Cost Comparison) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Wiring a large bulk deposit to an unverified Facebook wholesale page without checking phys).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Wholesale Supplier & Vendor Comparison Sheet — Summary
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
- **Related suite router:** Return to `faber-biz-local` when the user's request shifts to another task inside Faber Local Biz.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-supplier-vet` — *"Help me with wholesale supplier & vendor comparison sheet. Ask me the quick interactive questions first."*
- `/faber-supplier-vet` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-supplier-vet` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
