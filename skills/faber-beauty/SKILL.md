---
name: faber-beauty
description: Entry point and router for Faber Beauty (10 specialist skills) — No-hype everyday grooming & care (non-medical): 3-step skincare, label/combo checks, humid-weather SPF, hair/scalp basics, budget shelf trims, fragrance picks, 5-min makeup, salon briefs, and carry-on toiletries.
---

# Faber Beauty Router (`faber-beauty`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Evidence-based cosmetic basics (gentle cleanser + moisturizer + broad-spectrum SPF 30+), patch-testing, non-medical dermatologist referral boundaries.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
No-hype everyday grooming & care (non-medical): 3-step skincare, label/combo checks, humid-weather SPF, hair/scalp basics, budget shelf trims, fragrance picks, 5-min makeup, salon briefs, and carry-on toiletries.

- **Built for:** everyday people wanting simple, budget-friendly skincare, haircare, and grooming routines without 10-step marketing hype (non-medical).
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-skin-routine` | Simple 3-Step Skincare Routine by Skin Type & Budget | Builds a calm, realistic Cleanser → Moisturizer → Sunscreen routine with zero unnecessary 10-step bloat (non-medical). |
| `faber-ingred-check` | Skincare Label Decoder & Active-Combo Conflict Checker | Reads pasted ingredient lists in plain English and flags irritation-prone active stacking before you burn your skin barrier. |
| `faber-sunscreen-pick` | Humid-Weather Broad-Spectrum SPF & Reapplication Guide | Explains SPF, PA++++/UVA, chemical vs mineral filters, exact 2-finger dosage, and zero white-cast tips for everyday wear. |
| `faber-hair-type` | Hair-Type Wash Cadence, Conditioning & Heat-Care Guide | Tailors wash frequency, detangling, and heat protection to straight, wavy, curly, coily, fine, or color-treated hair. |
| `faber-scalp-care` | Everyday Oily/Dry Scalp & Buildup Routine (Non-Medical) | Separates simple product buildup or mild flakes from persistent scalp conditions that need a dermatologist. |
| `faber-groom-budget` | Budget Grooming & Skincare Shelf Trimmer | Cuts a cluttered, expensive 10-product routine down to 4 effective, affordable staples that actually get used. |
| `faber-fragrance-pick` | Weather & Occasion Fragrance Picker (EDT / EDP / Notes) | Helps pick versatile, non-overpowering scents matched to tropical heat, offices, evenings, and budget without blind-buy regret. |
| `faber-makeup-basic` | 5-Minute Everyday & Video-Call Makeup Guide | Creates a fast, natural, minimal-product routine (even complexion, brows, lip/cheek tint) suited to humid weather or Zoom calls. |
| `faber-salon-brief` | Clear Barber & Hair-Stylist Communication Brief | Helps you bring the right reference photos and describe exact length, layers, bangs, and maintenance level so you stop leaving with regret cuts. |
| `faber-travel-toiletries` | Leak-Proof 100 ml Carry-On Toiletry Kit | Packs skincare, hair, and dental essentials cleanly inside one 1-liter airport liquid bag with zero mid-flight explosions. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-beauty` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Beauty task do you need?
1. `faber-skin-routine` — Simple 3-Step Skincare Routine by Skin Type & Budget
2. `faber-ingred-check` — Skincare Label Decoder & Active-Combo Conflict Checker
3. `faber-sunscreen-pick` — Humid-Weather Broad-Spectrum SPF & Reapplication Guide
4. `faber-hair-type` — Hair-Type Wash Cadence, Conditioning & Heat-Care Guide
5. `faber-scalp-care` — Everyday Oily/Dry Scalp & Buildup Routine (Non-Medical)
6. `faber-groom-budget` — Budget Grooming & Skincare Shelf Trimmer
7. `faber-fragrance-pick` — Weather & Occasion Fragrance Picker (EDT / EDP / Notes)
8. `faber-makeup-basic` — 5-Minute Everyday & Video-Call Makeup Guide
9. `faber-salon-brief` — Clear Barber & Hair-Stylist Communication Brief
10. `faber-travel-toiletries` — Leak-Proof 100 ml Carry-On Toiletry Kit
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
- `/faber-beauty` — *"Help me choose the right Faber Beauty skill. Ask me quick interactive questions first."*
- `/faber-skin-routine` — *"Run simple 3-step skincare routine by skin type & budget with real verified baselines."*
- `/faber-travel-toiletries` — *"Walk me through leak-proof 100 ml carry-on toiletry kit step by step."*

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
