---
name: faber-ecom
description: Entry point and router for Faber Ecom (10 specialist skills) — E-commerce store ops: product-page optimization, cart recovery, SKU architecture, fulfillment SOPs, return policies, bundle math, UGC briefs, store speed, seasonal calendars, and unit economics.
---

# Faber Ecom Router (`faber-ecom`)

> **Category:** Product & Growth · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact contribution-margin & landed-COGS math, honest shipping/return policies, Core Web Vitals speed, zero dark-pattern checkout tricks.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
E-commerce store ops: product-page optimization, cart recovery, SKU architecture, fulfillment SOPs, return policies, bundle math, UGC briefs, store speed, seasonal calendars, and unit economics.

- **Built for:** Shopify, WooCommerce, Shopee, Lazada, and DTC store operators optimizing product pages, unit economics, carts, and fulfillment.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-pdp-opt` | High-Trust Product Detail Page (PDP) Conversion Blueprint | Structures above-the-fold gallery, scannable benefits, sizing/specs, shipping clarity, and real reviews so mobile shoppers buy confidently. |
| `faber-cart-recover` | Helpful Abandoned-Cart & Checkout Recovery Flow | Builds a polite 3-touch cart recovery sequence that solves real checkout friction (shipping, sizing, payment error) without training buyers to wait for coupons. |
| `faber-sku-arch` | Clean SKU Naming, Variants & Barcode System | Designs human-readable, scalable SKU codes (`CAT-STYLE-COL-SIZE`) so inventory counts, pick-pack, and multi-channel sync never tangle. |
| `faber-fulfill-sop` | Error-Free Pick, Pack, QC & Dispatch SOP | Cuts wrong-item shipments and damaged-in-transit claims with a clean 5-step packing station workflow. |
| `faber-return-pol` | Clear, Fair Return, Exchange & Refund Policy Builder | Writes plain-English return/exchange terms that build buyer confidence while protecting small stores from wardrobing and abuse. |
| `faber-bundle-math` | Profitable Product Bundle, Tiered-Break & Free-Ship Math | Calculates exact Average Order Value (AOV), shipping-absorption thresholds, and bundle pricing that lifts net profit per shipment. |
| `faber-ugc-brief` | Creator UGC Product Video & Photo Brief Template | Gives micro-creators a crisp 1-page brief (key hooks, must-show features, do/don't rules, usage rights) so you get authentic converting clips. |
| `faber-store-speed` | E-Commerce Storefront Speed & Conversion-Impact Audit | Cuts sluggish Shopify/WooCommerce/custom store load times by trimming bloated apps, heavy hero images, and render-blocking scripts. |
| `faber-seasonal-cal` | 90-Day E-Commerce Promo, Inventory & Holiday Calendar | Works backward from peak sales (BFCM, 11.11, 12.12, Valentine's, Payday) so stock, creatives, emails, and courier cutoffs are locked early. |
| `faber-unit-econ` | True E-Commerce Contribution Margin & MER Calculator | Maps landed COGS, shipping, payment/platform fees, return rate, and ad spend (CAC/MER) into exact per-order net profit. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-ecom` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Ecom task do you need?
1. `faber-pdp-opt` — High-Trust Product Detail Page (PDP) Conversion Blueprint
2. `faber-cart-recover` — Helpful Abandoned-Cart & Checkout Recovery Flow
3. `faber-sku-arch` — Clean SKU Naming, Variants & Barcode System
4. `faber-fulfill-sop` — Error-Free Pick, Pack, QC & Dispatch SOP
5. `faber-return-pol` — Clear, Fair Return, Exchange & Refund Policy Builder
6. `faber-bundle-math` — Profitable Product Bundle, Tiered-Break & Free-Ship Math
7. `faber-ugc-brief` — Creator UGC Product Video & Photo Brief Template
8. `faber-store-speed` — E-Commerce Storefront Speed & Conversion-Impact Audit
9. `faber-seasonal-cal` — 90-Day E-Commerce Promo, Inventory & Holiday Calendar
10. `faber-unit-econ` — True E-Commerce Contribution Margin & MER Calculator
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
- `/faber-ecom` — *"Help me choose the right Faber Ecom skill. Ask me quick interactive questions first."*
- `/faber-pdp-opt` — *"Run high-trust product detail page (pdp) conversion blueprint with real verified baselines."*
- `/faber-unit-econ` — *"Walk me through true e-commerce contribution margin & mer calculator step by step."*
