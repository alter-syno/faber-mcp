---
name: faber-shop
description: Entry point and router for Faber Shop (10 specialist skills) — Smart buying, fake-listing detection, warranty logs, return claims, aisle grocery lists, unit-price math, subscription audits, gifts, secondhand inspections, and size conversions.
---

# Faber Shop Router (`faber-shop`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Unit-price normalization (per 100g/100ml/unit), Total Cost of Ownership (TCO), EU/US/PH DTI consumer-return principles, ISO 9407 Mondopoint shoe sizing.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Smart buying, fake-listing detection, warranty logs, return claims, aisle grocery lists, unit-price math, subscription audits, gifts, secondhand inspections, and size conversions.

- **Built for:** everyday shoppers, families, students, and bargain hunters making smarter purchases and defending consumer rights.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-buy-compare` | Side-by-Side Product Spec, Longevity & TCO Comparison | Compares 2–5 products objectively on real specs, repairability, consumable costs, and total cost of ownership. |
| `faber-fake-spot` | Counterfeit Listing, Fake Review & Sketchy Store Checker | Audits online product listings, seller profiles, and reviews for counterfeit signals and dropship traps before you pay. |
| `faber-warranty-log` | Receipt, Serial Number & Warranty Claim Tracker | Builds a clean, searchable home warranty log with expiry alerts, proof-of-purchase checklist, and claim-window tracking. |
| `faber-return-claim` | Refund, Return & Damaged-Parcel Dispute Builder | Writes firm, evidence-backed return/refund requests and escalation scripts for e-commerce platforms, stores, and couriers. |
| `faber-grocery-list` | Budget-Matched Weekly Grocery List by Store Aisle | Turns meals, pantry leftovers, and a strict budget into an aisle-grouped shopping list with zero waste. |
| `faber-bulk-math` | True Unit-Price & Shrinkflation Calculator | Compares pack sizes, BOGO promos, and bulk bundles using exact per-100g / per-100ml / per-unit math. |
| `faber-sub-audit` | Recurring Subscription Audit & Cancel Script Builder | Uncovers forgotten monthly/annual renewals, calculates annual drain, and drafts crisp cancel or retention-discount scripts. |
| `faber-gift-pick` | Thoughtful, Budget-Capped Gift Finder | Matches real, non-cliché gift ideas to the recipient's actual habits, space, and your strict budget. |
| `faber-secondhand` | Used Electronics, Furniture & Appliance Inspection Guide | Gives a step-by-step physical + software inspection checklist before handing over cash for secondhand items. |
| `faber-size-fit` | Global Shoe & Clothing Size Converter & Fit Guide | Converts US/UK/EU/CM/JP sizes accurately using foot length (cm) and real garment measurements instead of unreliable letter tags. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-shop` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Shop task do you need?
1. `faber-buy-compare` — Side-by-Side Product Spec, Longevity & TCO Comparison
2. `faber-fake-spot` — Counterfeit Listing, Fake Review & Sketchy Store Checker
3. `faber-warranty-log` — Receipt, Serial Number & Warranty Claim Tracker
4. `faber-return-claim` — Refund, Return & Damaged-Parcel Dispute Builder
5. `faber-grocery-list` — Budget-Matched Weekly Grocery List by Store Aisle
6. `faber-bulk-math` — True Unit-Price & Shrinkflation Calculator
7. `faber-sub-audit` — Recurring Subscription Audit & Cancel Script Builder
8. `faber-gift-pick` — Thoughtful, Budget-Capped Gift Finder
9. `faber-secondhand` — Used Electronics, Furniture & Appliance Inspection Guide
10. `faber-size-fit` — Global Shoe & Clothing Size Converter & Fit Guide
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-shop` — *"Help me choose the right Faber Shop skill. Ask me quick interactive questions first."*
- `/faber-buy-compare` — *"Run side-by-side product spec, longevity & tco comparison with real verified baselines."*
- `/faber-size-fit` — *"Walk me through global shoe & clothing size converter & fit guide step by step."*
