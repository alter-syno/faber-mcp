---
name: faber-biz-local
description: Entry point and router for Faber Local Biz (10 specialist skills) — Small-shop & home-business ops: store launch checks, margin/break-even math, simple stock trackers, supplier vetting, honest product listings, customer-service scripts, promo ROI, daily cashbox, PH permits, and review replies.
---

# Faber Local Biz Router (`faber-biz-local`)

> **Category:** Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact margin vs markup math, daily cash-box reconciliation, verified local permit checklists (`[VERIFY]` LGU/DTI/BIR), honest customer service.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Small-shop & home-business ops: store launch checks, margin/break-even math, simple stock trackers, supplier vetting, honest product listings, customer-service scripts, promo ROI, daily cashbox, PH permits, and review replies.

- **Built for:** sari-sari store owners, home bakers, salon/barbershop owners, market stalls, and small online sellers running practical daily shop ops.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-store-launch` | Small Shop, Stall & Home-Business Opening Checklist | Plans location/foot-traffic checks, starter capital split, essential equipment, and Day-1 soft-opening workflow. |
| `faber-margin-calc` | True Markup vs Margin & Daily Break-Even Calculator | Calculates real profit after ingredients/COGS, packaging, platform fees, utilities, and spoilage so you never sell at a hidden loss. |
| `faber-inventory` | Simple Fast-Mover vs Slow-Mover Stock Reorder Tracker | Sets up a painless notebook or spreadsheet reorder system with minimum stock alerts and FIFO rotation. |
| `faber-supplier-vet` | Wholesale Supplier & Vendor Comparison Sheet | Compares 2–4 suppliers on landed unit cost, MOQ, payment terms, defect returns, and backup reliability. |
| `faber-shop-listing` | Clear, High-Trust Marketplace & Local Shop Listings | Writes honest, scannable Facebook Marketplace, Shopee, Lazada, or Google Business listings that cut repetitive 'HM?' messages. |
| `faber-cs-scripts` | Warm, Fast Customer-Service Reply Templates | Creates copy-paste replies for price inquiries, stockouts, courier delays, damaged parcels, and upset buyers. |
| `faber-promo-calc` | Discount, Bundle & Free-Shipping Promo Profitability Check | Tests whether a '20% off', 'Buy 2 Get 1', or 'Free Shipping' promo actually grows net profit or quietly bleeds cash. |
| `faber-cashflow-day` | 5-Minute Daily Shop Cash-Box Tally Sheet | Sets up a dead-simple daily closing routine separating gross sales, restock cash, expenses, GCash/e-wallet inflows, and real profit. |
| `faber-permits-ph` | Plain-English Philippine Small-Business Permit Roadmap | Explains the typical sequence (Barangay Clearance → DTI/SEC → Mayor's Business Permit → BIR Registration) with strict local verification flags. |
| `faber-review-reply` | Graceful 5-Star & 1-Star Public Review Reply Templates | Writes human, non-robotic replies to happy customers AND calm, trust-building responses to unfair or angry 1-star reviews. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-biz-local` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Local Biz task do you need?
1. `faber-store-launch` — Small Shop, Stall & Home-Business Opening Checklist
2. `faber-margin-calc` — True Markup vs Margin & Daily Break-Even Calculator
3. `faber-inventory` — Simple Fast-Mover vs Slow-Mover Stock Reorder Tracker
4. `faber-supplier-vet` — Wholesale Supplier & Vendor Comparison Sheet
5. `faber-shop-listing` — Clear, High-Trust Marketplace & Local Shop Listings
6. `faber-cs-scripts` — Warm, Fast Customer-Service Reply Templates
7. `faber-promo-calc` — Discount, Bundle & Free-Shipping Promo Profitability Check
8. `faber-cashflow-day` — 5-Minute Daily Shop Cash-Box Tally Sheet
9. `faber-permits-ph` — Plain-English Philippine Small-Business Permit Roadmap
10. `faber-review-reply` — Graceful 5-Star & 1-Star Public Review Reply Templates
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
- `/faber-biz-local` — *"Help me choose the right Faber Local Biz skill. Ask me quick interactive questions first."*
- `/faber-store-launch` — *"Run small shop, stall & home-business opening checklist with real verified baselines."*
- `/faber-review-reply` — *"Walk me through graceful 5-star & 1-star public review reply templates step by step."*
