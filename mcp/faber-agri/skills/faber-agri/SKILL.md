---
name: faber-agri
description: Router for Faber Agri — picks the right specialist skill across soil health, planting calendars, hydroponics, organic pest care, drip irrigation, composting, containers, livestock logs, and farm yield tracking.
---

# Faber Agri (Router)

> **Category:** Agriculture · **10 specialist skills** · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Soil pH, Drainage & Organic Amendments | `faber-soil-check` | Interprets soil texture, drainage, pH, and organic matter with practical amendment ratios without over-fertilizing |
| Planting, Sun & Harvest Calendar | `faber-crop-cal` | Builds a realistic sowing, transplanting, succession-planting, and harvest calendar matched to local climate, rainy/dry seasons, or frost dates |
| Hydroponics Kratky, DWC & NFT Setup | `faber-hydro-setup` | Configures non-circulating Kratky, Deep Water Culture, or NFT hydroponic systems with target pH, EC/PPM, aeration, and algae control |
| Organic Pest & Disease IPM Diagnosis | `faber-pest-id` | Identifies common garden pests and fungal issues from symptoms and recommends least-toxic Integrated Pest Management (IPM) steps |
| Low-Water Drip Irrigation Layout | `faber-drip-plan` | Designs efficient gravity or pressurized drip irrigation zones with emitter spacing, pressure regulation, filtration, and watering schedules |
| Seed Germination & Transplant Guide | `faber-seed-start` | Plans sowing depth, moisture, temperature, lighting, thinning, and hardening-off steps for high germination rates and strong seedlings |
| Compost Troubleshooting & C:N Ratios | `faber-compost-fix` | Fixes smelly, slimy, dry, cold, slow, or pest-attracting compost piles using verified carbon-to-nitrogen ratios and airflow adjustments |
| Small-Space Balcony & Pot Gardening | `faber-container-grow` | Matches container size, drainage, potting mix, weight limits, and feeding schedules for productive balcony, patio, and rooftop pots |
| Livestock Feed, Vaccine & Flock Records | `faber-livestock-log` | Creates clean, printable record templates for backyard poultry, goats, pigs, or cattle covering feed conversion, vaccines, mortality, and biosecurity |
| Harvest Weight, Spoilage & Break-Even Tracker | `faber-farm-yield` | Tracks plot-level harvest weights, marketable vs spoiled ratios, input costs, and true break-even selling price per kilogram |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Agri task do you need?: [ Soil / Planting, / Hydroponics / Organic / Low-Water / Seed / Compost / Small-Space / Livestock / Harvest ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
