---
name: faber-bundle-math
description: Calculates exact Average Order Value (AOV), shipping-absorption thresholds, and bundle pricing that lifts net profit per shipment. Part of Faber Ecom (Product & Growth).
---

# Profitable Product Bundle, Tiered-Break & Free-Ship Math (`faber-bundle-math`)

> **Suite:** Faber Ecom · **Category:** Product & Growth · **Standards:** Exact contribution-margin & landed-COGS math, honest shipping/return policies, Core Web Vitals speed, zero dark-pattern checkout tricks.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Calculates exact Average Order Value (AOV), shipping-absorption thresholds, and bundle pricing that lifts net profit per shipment.

- **Target audience:** Shopify, WooCommerce, Shopee, Lazada, and DTC store operators optimizing product pages, unit economics, carts, and fulfillment.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Profitable Product Bundle, Tiered-Break & Free-Ship Math:
1. Individual product prices, COGS, and shipping cost per order: ____
2. Current AOV & desired free-shipping threshold: ____
3. Candidate bundle items (complementary vs multi-pack): ____
4. Payment/marketplace % fees: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Individual product prices, COGS, and shipping cost per order | Required before finalizing | Ask once if missing |
| 2 | Current AOV & desired free-shipping threshold | Required before finalizing | Ask once if missing |
| 3 | Candidate bundle items (complementary vs multi-pack) | Required before finalizing | Ask once if missing |
| 4 | Payment/marketplace % fees | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Set Free Shipping at `AOV × 1.20–1.35`** | Place the free-shipping bar just above current average order value so shoppers add 1 extra high-margin item to unlock it | Verify online / official primary source when live |
| **Exact Bundle Net-Profit Test** | `Bundle Net = Bundle Price - Sum(COGS) - Packaging - Shipping - Platform Fees` — ensure net profit DOLLARS beat single-item orders! | Verify online / official primary source when live |
| **Pair Slow Movers With Bestsellers** | Bundle a high-margin complementary accessory with your #1 hero SKU instead of slashing hero prices | Verify online / official primary source when live |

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

1. **Avoid:** Offering 'Free Shipping on $15 orders' when courier + packaging costs $6.
2. **Avoid:** Discounting bundles by 35% on a 40%-margin product (zero profit left!).

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Set Free Shipping at `AOV × 1.20–1.35`) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Offering 'Free Shipping on $15 orders' when courier + packaging costs $6).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Profitable Product Bundle, Tiered-Break & Free-Ship Math — Summary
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
- **Related suite router:** Return to `faber-ecom` when the user's request shifts to another task inside Faber Ecom.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-bundle-math` — *"Help me with profitable product bundle, tiered-break & free-ship math. Ask me the quick interactive questions first."*
- `/faber-bundle-math` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-bundle-math` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
