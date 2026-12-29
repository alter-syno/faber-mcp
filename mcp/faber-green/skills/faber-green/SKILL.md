---
name: faber-green
description: Entry point and router for Faber Green (10 specialist skills) — No-guilt practical sustainability: repair-first triage, fire-safe e-waste disposal, money-saving plastic swaps, water-bill cuts, zero-waste food scraps, greenwash spotting, garment mending, rain harvesting, commute math, and top-3 home eco audits.
---

# Faber Green Router (`faber-green`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Right-to-repair TCO math, lithium-ion fire-safe e-waste disposal, verified eco-certifications vs greenwashing, practical household resource math.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
No-guilt practical sustainability: repair-first triage, fire-safe e-waste disposal, money-saving plastic swaps, water-bill cuts, zero-waste food scraps, greenwash spotting, garment mending, rain harvesting, commute math, and top-3 home eco audits.

- **Built for:** practical households, renters, and conscious consumers cutting waste, fixing gear first, spotting greenwashing, and saving real money.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-repair-first` | Right-to-Repair Fix-vs-Replace Decision Triage | Evaluates whether a broken phone, appliance, bag, or tool is worth repairing using parts availability, safety, and TCO math. |
| `faber-ewaste-safe` | Fire-Safe Lithium Battery & E-Waste Disposal Guide | Gives safe wiping, swollen-battery handling, and proper recycling steps for old phones, laptops, power banks, and cables. |
| `faber-plastic-swap` | Money-Saving Reusable Swaps (Zero Gimmick Clutter) | Focuses ONLY on practical everyday swaps that actually pay for themselves and get used daily — skipping green consumerism. |
| `faber-water-save` | Low-Effort Household Water-Bill & Leak Audit | Cuts monthly water bills fast via toilet dye-leak tests, low-flow aerators, and efficient laundry/dish habits. |
| `faber-food-scrap` | Fridge-Life Extension & Zero-Waste Kitchen Scrap Plan | Cuts grocery waste by 30–50% through proper produce storage, freezer prep, and practical ways to use stems, bones, and leftovers. |
| `faber-greenwash-spot` | Corporate & Product Greenwashing Claim Auditor | Separates genuine, third-party-certified environmental claims from vague 'eco-friendly / carbon-neutral / biodegradable' marketing spin. |
| `faber-thrift-care` | Simple Mending, Patching & Gear-Lifespan Extension | Gives beginner-friendly 10-minute fixes for missing buttons, popped seams, snagged knits, stuck zippers, and peeling bag straps. |
| `faber-rain-harvest` | Safe, Mosquito-Proof Backyard Rainwater Harvesting | Designs a simple roof-gutter rain-barrel setup for garden watering with first-flush diversion and strict mosquito screening. |
| `faber-commute-calc` | Honest Commute Cost, Time & Emissions Comparator | Compares car, motorcycle, transit, carpool, e-bike, and hybrid WFH on real all-in monthly cost, door-to-door minutes, and CO₂. |
| `faber-home-audit-eco` | Top-3 High-Impact Home Energy & Waste Audit (No Guilt) | Ranks the top 3 changes in YOUR specific home that save the most money and energy — ignoring low-impact performative trivia. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-green` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Green task do you need?
1. `faber-repair-first` — Right-to-Repair Fix-vs-Replace Decision Triage
2. `faber-ewaste-safe` — Fire-Safe Lithium Battery & E-Waste Disposal Guide
3. `faber-plastic-swap` — Money-Saving Reusable Swaps (Zero Gimmick Clutter)
4. `faber-water-save` — Low-Effort Household Water-Bill & Leak Audit
5. `faber-food-scrap` — Fridge-Life Extension & Zero-Waste Kitchen Scrap Plan
6. `faber-greenwash-spot` — Corporate & Product Greenwashing Claim Auditor
7. `faber-thrift-care` — Simple Mending, Patching & Gear-Lifespan Extension
8. `faber-rain-harvest` — Safe, Mosquito-Proof Backyard Rainwater Harvesting
9. `faber-commute-calc` — Honest Commute Cost, Time & Emissions Comparator
10. `faber-home-audit-eco` — Top-3 High-Impact Home Energy & Waste Audit (No Guilt)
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
- `/faber-green` — *"Help me choose the right Faber Green skill. Ask me quick interactive questions first."*
- `/faber-repair-first` — *"Run right-to-repair fix-vs-replace decision triage with real verified baselines."*
- `/faber-home-audit-eco` — *"Walk me through top-3 high-impact home energy & waste audit (no guilt) step by step."*
