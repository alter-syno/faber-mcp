---
name: faber-craft-bar
description: Entry point and router for Faber Craft Bar (10 specialist skills) — Sensory kitchen & beverage craft: espresso dialing, pour-over tuning, tea steeping, coffee water, bean selection, craft mocktails, cheese boards, spice blends, whetstone knife sharpening, and cast-iron care.
---

# Faber Craft Bar Router (`faber-craft-bar`)

> **Category:** Food & Craft · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** SCA brew ratios & water targets, espresso extraction mechanics (dose/yield/time), whetstone bevel geometry (15° Japanese vs 20° Western), cast-iron polymerization.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Sensory kitchen & beverage craft: espresso dialing, pour-over tuning, tea steeping, coffee water, bean selection, craft mocktails, cheese boards, spice blends, whetstone knife sharpening, and cast-iron care.

- **Built for:** home baristas, tea drinkers, home cooks, and craft hobbyists dialing in coffee, tea, mocktails, spices, sharp knives, and cast iron with precision.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-espresso-dial` | Espresso Dial-In & Taste Troubleshooting Matrix | Fixes sour, bitter, watery, or channeling espresso shots by changing ONE variable at a time (dose, yield, grind, time). |
| `faber-pourover-fix` | V60, AeroPress & French Press Ratio & Drawdown Fixer | Tunes filter coffee recipes with exact gram ratios, water temperatures, bloom timing, and grind adjustments. |
| `faber-tea-steep` | Precision Loose-Leaf Tea Steeping & Gongfu Guide | Matches exact water temperature, leaf-to-water ratio, and re-steep times for green, white, oolong, black, herbal, and pu-erh teas. |
| `faber-coffee-water` | Brewing Water Mineral Balance & Machine Scale Prevention | Optimizes water hardness and alkalinity for sweeter coffee/tea while protecting espresso boilers from scale damage. |
| `faber-bean-pick` | Coffee Bean Label Decoder, Roast Date & Storage Guide | Decodes origin, processing (washed/natural/honey), roast date, and airtight storage so you stop buying stale supermarket beans. |
| `faber-mocktail-bal` | Craft Zero-Proof Mocktail Balance & Recipe Builder | Builds complex, adult zero-proof drinks using real acid, sweet, bitter/tannic, aroma, and dilution balance — not sugary soda punch. |
| `faber-cheese-pair` | Balanced Cheese & Grazing Board Planner by Budget | Designs crowd-pleasing cheese and snack boards balanced across soft/hard/aged textures, salt, sweet, crunch, and exact per-person portions. |
| `faber-spice-blend` | Custom Pantry Spice Blend, Dry Rub & Blooming Guide | Builds balanced homemade spice rubs, curries, and seasoning blends using whole-spice toasting and exact salt ratios. |
| `faber-knife-sharpen` | Whetstone Knife Sharpening & Blade-Care Guide | Teaches exact sharpening angles (15° Japanese vs 20° Western), burr detection, honing vs sharpening, and cutting-board care. |
| `faber-cast-iron` | Cast Iron & Carbon Steel Seasoning, Cooking & De-Rusting | Demystifies non-stick seasoning polymerization, heat control, safe soap cleaning, and restoring rusty skillets cleanly. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-craft-bar` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Craft Bar task do you need?
1. `faber-espresso-dial` — Espresso Dial-In & Taste Troubleshooting Matrix
2. `faber-pourover-fix` — V60, AeroPress & French Press Ratio & Drawdown Fixer
3. `faber-tea-steep` — Precision Loose-Leaf Tea Steeping & Gongfu Guide
4. `faber-coffee-water` — Brewing Water Mineral Balance & Machine Scale Prevention
5. `faber-bean-pick` — Coffee Bean Label Decoder, Roast Date & Storage Guide
6. `faber-mocktail-bal` — Craft Zero-Proof Mocktail Balance & Recipe Builder
7. `faber-cheese-pair` — Balanced Cheese & Grazing Board Planner by Budget
8. `faber-spice-blend` — Custom Pantry Spice Blend, Dry Rub & Blooming Guide
9. `faber-knife-sharpen` — Whetstone Knife Sharpening & Blade-Care Guide
10. `faber-cast-iron` — Cast Iron & Carbon Steel Seasoning, Cooking & De-Rusting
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
- `/faber-craft-bar` — *"Help me choose the right Faber Craft Bar skill. Ask me quick interactive questions first."*
- `/faber-espresso-dial` — *"Run espresso dial-in & taste troubleshooting matrix with real verified baselines."*
- `/faber-cast-iron` — *"Walk me through cast iron & carbon steel seasoning, cooking & de-rusting step by step."*
