---
name: faber-food
description: Router for Faber Food — picks the right specialist skill across recipe scaling, ingredient swaps, food safety temps, baking fixes, food costing, menu engineering, batch prep, fermentation, pantries, and catering math.
---

# Faber Food (Router)

> **Category:** Food & Kitchen · **10 specialist skills** · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Recipe Scaling & Baker's Percentages | `faber-recipe-scale` | Scales recipes accurately by weight, pan area/volume, and baker's percentages so texture, seasoning, and rise hold up at any batch size |
| Smart Baking & Cooking Ingredient Swaps | `faber-sub-ingred` | Provides functionally accurate swaps for allergies, budget, or missing items while preserving fat, acid, moisture, binding, and leavening |
| Safe Temps, Thawing & Storage Guide | `faber-food-safety` | Applies USDA-aligned internal cooking temperatures, Danger Zone timing, safe thawing, cooling, and fridge/freezer storage windows |
| Baking Defect Diagnosis & Fixes | `faber-bake-trouble` | Diagnoses dense cakes, sunken centers, flat cookies, gummy bread, tough pastry, and broken buttercream with exact cause-and-fix tables |
| Recipe Costing, Waste Factor & Menu Price | `faber-food-cost` | Calculates true per-serving cost including trim/yield loss, packaging, fuel/overhead, platform commissions, and target food-cost % |
| Menu Engineering Profit-Popularity Matrix | `faber-menu-eng` | Classifies menu items into Stars, Plowhorses, Puzzles, and Dogs using contribution margin and sales mix to boost profit without raising every price |
| Mise en Place & Batch-Cooking Timeline | `faber-kitchen-prep` | Creates backward-scheduled cooking timelines so multi-dish dinners or big customer orders finish hot, safe, and stress-free together |
| Safe Lacto-Fermentation & Sourdough Log | `faber-ferment-log` | Computes safe brine/salt percentages, starter feeding ratios, ambient temp timing, and safety cues for pickles, kimchi, and sourdough |
| Budget Essential Pantry & Spice List | `faber-pantry-build` | Builds a tight, high-utility pantry list matched to your cuisine style so you can cook 20+ real meals without buying random single-use bottles |
| Event Portion, Drink & Ice Calculator | `faber-cater-calc` | Estimates realistic food weights, rice/starch, dessert, drinks, ice, and buffer portions by guest count, event length, and meal style |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Food task do you need?: [ Recipe / Smart / Safe / Baking / Recipe / Menu / Mise / Safe / Budget / Event ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
