---
name: faber-baking
description: Entry point and router for Faber Baking (10 specialist skills) — Artisan bread & pastry science: baker's percentages, sourdough starter care, bulk fermentation, crumb diagnosis, croissant lamination, choux troubleshooting, chocolate tempering, oven spring, flour blends, and bakery schedules.
---

# Faber Baking Router (`faber-baking`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Weight-only gram precision (never volume cups!), real dough-temp & fermentation science, food-safe internal temps.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Artisan bread & pastry science: baker's percentages, sourdough starter care, bulk fermentation, crumb diagnosis, croissant lamination, choux troubleshooting, chocolate tempering, oven spring, flour blends, and bakery schedules.

- **Built for:** home bakers and cottage bakery makers mastering sourdough fermentation, baker's percentages, lamination, choux, and chocolate tempering.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-baker-pct` | Baker's Percentage Formula & Hydration Calculator | Converts any bread/pastry recipe into exact gram-based baker's percentages (`Total Flour = 100%`) for effortless scaling and hydration tuning. |
| `faber-starter-care` | Healthy Sourdough Starter Maintenance & Revival Guide | Builds, feeds, revives sluggish/acidic starters, and manages low-waste fridge storage cleanly. |
| `faber-bulk-ferm` | Temperature-Driven Bulk Fermentation Timing Guide | Stops under-proofed gummy bricks and over-proofed flat pancakes by reading dough temperature (`DDT`) and volume rise instead of blind clock times. |
| `faber-crumb-read` | Sourdough & Bread Crumb Diagnostic (Under vs Over-Proofed) | Diagnoses fool's crumb, giant cavern tunnels, gummy bottom bands, and flat frisbees from crumb description and recipe notes. |
| `faber-lamination` | Crisp Croissant & Puff-Pastry Lamination Temperature Guide | Prevents butter shattering and melting during lock-in and folds by matching butter plasticity (`14–16°C`) to cold dough. |
| `faber-choux-fix` | Hollow, Crisp Choux Pastry (Profiteroles / Éclairs) Troubleshooter | Nails panade drying, exact 'V-ribbon' egg consistency, and steam-vent baking so puffs stay tall and crisp instead of collapsing. |
| `faber-choc-temper` | Glossy, Snap-Ready Chocolate Tempering Guide (Seeding / Sous-Vide) | Explains exact cocoa-butter Form V crystal curves for dark, milk, and white chocolate with zero chalky bloom. |
| `faber-oven-spring` | Maximum Artisan Bread Oven Spring, Steam & Scoring | Delivers dramatic bakery ears and blistered thin crusts in a regular home oven using Dutch ovens, steam trays, and 30° shallow blade scoring. |
| `faber-flour-blend` | Flour Protein, Whole-Grain & Local Substitution Guide | Adapts recipes cleanly across bread flour (12–14%), all-purpose (10–11.5%), cake flour (7–9%), whole wheat, and rye without guessing. |
| `faber-pastry-sched` | Stress-Free Home Bakery & Multi-Batch Prep Schedule | Sequences overnight cold-ferments, make-ahead fillings, oven-temperature blocks, and packaging for weekend cottage-bakery orders. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-baking` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Baking task do you need?
1. `faber-baker-pct` — Baker's Percentage Formula & Hydration Calculator
2. `faber-starter-care` — Healthy Sourdough Starter Maintenance & Revival Guide
3. `faber-bulk-ferm` — Temperature-Driven Bulk Fermentation Timing Guide
4. `faber-crumb-read` — Sourdough & Bread Crumb Diagnostic (Under vs Over-Proofed)
5. `faber-lamination` — Crisp Croissant & Puff-Pastry Lamination Temperature Guide
6. `faber-choux-fix` — Hollow, Crisp Choux Pastry (Profiteroles / Éclairs) Troubleshooter
7. `faber-choc-temper` — Glossy, Snap-Ready Chocolate Tempering Guide (Seeding / Sous-Vide)
8. `faber-oven-spring` — Maximum Artisan Bread Oven Spring, Steam & Scoring
9. `faber-flour-blend` — Flour Protein, Whole-Grain & Local Substitution Guide
10. `faber-pastry-sched` — Stress-Free Home Bakery & Multi-Batch Prep Schedule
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
- `/faber-baking` — *"Help me choose the right Faber Baking skill. Ask me quick interactive questions first."*
- `/faber-baker-pct` — *"Run baker's percentage formula & hydration calculator with real verified baselines."*
- `/faber-pastry-sched` — *"Walk me through stress-free home bakery & multi-batch prep schedule step by step."*
