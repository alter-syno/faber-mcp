---
name: faber-plant-in
description: Entry point and router for Faber Plant In (10 specialist skills) — Indoor houseplant care: real light measurement, fixing overwatering, chunky aroid soil, node propagation, repotting/root rot, indoor pests, orchids, closed terrariums, pet-safe plants, and vacation watering.
---

# Faber Plant In Router (`faber-plant-in`)

> **Category:** Home & DIY · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Light-first placement (foot-candles/lux), soil-moisture check over calendar schedules, ASPCA pet-toxicity verification (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Indoor houseplant care: real light measurement, fixing overwatering, chunky aroid soil, node propagation, repotting/root rot, indoor pests, orchids, closed terrariums, pet-safe plants, and vacation watering.

- **Built for:** apartment and home houseplant owners keeping tropical foliage, orchids, succulents, and terrariums thriving without overwatering.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-light-meter` | Real Indoor Light Assessment (What 'Bright Indirect' Actually Means) | Translates vague plant tags into real window direction, distance drop-off, phone lux readings, and affordable grow-light sizing. |
| `faber-overwater` | Stop Overwatering & Root-Rot Triage (Ditch Calendar Schedules) | Replaces blind 'water every Sunday' habits with finger/chopstick moisture checks, drainage basics, and root-rot rescue. |
| `faber-soil-aroid` | Chunky Well-Draining Soil Mixes (Aroids, Succulents & Ferns) | Blends airy, rot-proof potting mixes (bark, perlite, pumice, coco coir) tailored to Monstera/Philodendron, cacti/succulents, or moisture-loving ferns. |
| `faber-prop-cut` | High-Success Stem-Node & Leaf Propagation Guide | Shows exact node identification, clean-blade cuts, water vs sphagnum/perlite rooting, and smooth transition to soil without shock. |
| `faber-repot-root` | Stress-Free Repotting & Root-Rot Rescue Walkthrough | Tells honestly when a plant actually needs repotting, picks the exact `+2–5 cm` pot upsize, and cleans mushy root rot safely. |
| `faber-indoor-pest` | Targeted Houseplant Pest ID & Eradication (Gnats, Mites, Mealybugs) | Separates harmless soil dwellers from fungus gnats, spider mites, mealybugs, thrips, and scale with safe, repeatable eradication plans. |
| `faber-orchid-care` | Foolproof Phalaenopsis Moth Orchid Care & Reblooming | Ditches the '3 ice cubes' myth and teaches clear-pot root reading, chunky bark watering, and triggering a fresh flower spike. |
| `faber-terrarium` | Self-Sustaining Closed Moss & Tropical Terrarium Builder | Builds layered false-bottom drainage, activated charcoal, airy substrate, and slow-growing humidity-loving plants that thrive under glass. |
| `faber-pet-safe-pl` | ASPCA-Verified Pet-Safe Houseplant Selector (Cats & Dogs) | Picks lush, non-toxic indoor plants for homes with curious cats/dogs and flags toxic lookalikes honestly (`[VERIFY]` ASPCA database). |
| `faber-vacay-water` | 7–21 Day Vacation Plant-Watering Survival Plan | Keeps houseplants alive while you travel without flooding roots using pre-trip light pullback, capillary wicks, and clear sitter notes. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-plant-in` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Plant In task do you need?
1. `faber-light-meter` — Real Indoor Light Assessment (What 'Bright Indirect' Actually Means)
2. `faber-overwater` — Stop Overwatering & Root-Rot Triage (Ditch Calendar Schedules)
3. `faber-soil-aroid` — Chunky Well-Draining Soil Mixes (Aroids, Succulents & Ferns)
4. `faber-prop-cut` — High-Success Stem-Node & Leaf Propagation Guide
5. `faber-repot-root` — Stress-Free Repotting & Root-Rot Rescue Walkthrough
6. `faber-indoor-pest` — Targeted Houseplant Pest ID & Eradication (Gnats, Mites, Mealybugs)
7. `faber-orchid-care` — Foolproof Phalaenopsis Moth Orchid Care & Reblooming
8. `faber-terrarium` — Self-Sustaining Closed Moss & Tropical Terrarium Builder
9. `faber-pet-safe-pl` — ASPCA-Verified Pet-Safe Houseplant Selector (Cats & Dogs)
10. `faber-vacay-water` — 7–21 Day Vacation Plant-Watering Survival Plan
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
- `/faber-plant-in` — *"Help me choose the right Faber Plant In skill. Ask me quick interactive questions first."*
- `/faber-light-meter` — *"Run real indoor light assessment (what 'bright indirect' actually means) with real verified baselines."*
- `/faber-vacay-water` — *"Walk me through 7–21 day vacation plant-watering survival plan step by step."*
