# Faber Food

<img src="./icons/logo.svg" alt="Faber Food" width="56" height="56" />

**Recipe scaling, ingredient swaps, food safety temps, baking fixes, food costing, menu engineering, batch prep, fermentation, pantries, and catering math.**

- **Category:** Food & Kitchen
- **Skills:** **11** (1 router `faber-food` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-food`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-food`](./skills/faber-food/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-food` |
| [`faber-recipe-scale`](./skills/faber-recipe-scale/SKILL.md) | Recipe Scaling & Baker's Percentages | `https://fabermcp.vercel.app/mcp/faber-recipe-scale` |
| [`faber-sub-ingred`](./skills/faber-sub-ingred/SKILL.md) | Smart Baking & Cooking Ingredient Swaps | `https://fabermcp.vercel.app/mcp/faber-sub-ingred` |
| [`faber-food-safety`](./skills/faber-food-safety/SKILL.md) | Safe Temps, Thawing & Storage Guide | `https://fabermcp.vercel.app/mcp/faber-food-safety` |
| [`faber-bake-trouble`](./skills/faber-bake-trouble/SKILL.md) | Baking Defect Diagnosis & Fixes | `https://fabermcp.vercel.app/mcp/faber-bake-trouble` |
| [`faber-food-cost`](./skills/faber-food-cost/SKILL.md) | Recipe Costing, Waste Factor & Menu Price | `https://fabermcp.vercel.app/mcp/faber-food-cost` |
| [`faber-menu-eng`](./skills/faber-menu-eng/SKILL.md) | Menu Engineering Profit-Popularity Matrix | `https://fabermcp.vercel.app/mcp/faber-menu-eng` |
| [`faber-kitchen-prep`](./skills/faber-kitchen-prep/SKILL.md) | Mise en Place & Batch-Cooking Timeline | `https://fabermcp.vercel.app/mcp/faber-kitchen-prep` |
| [`faber-ferment-log`](./skills/faber-ferment-log/SKILL.md) | Safe Lacto-Fermentation & Sourdough Log | `https://fabermcp.vercel.app/mcp/faber-ferment-log` |
| [`faber-pantry-build`](./skills/faber-pantry-build/SKILL.md) | Budget Essential Pantry & Spice List | `https://fabermcp.vercel.app/mcp/faber-pantry-build` |
| [`faber-cater-calc`](./skills/faber-cater-calc/SKILL.md) | Event Portion, Drink & Ice Calculator | `https://fabermcp.vercel.app/mcp/faber-cater-calc` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-food` or any specialist skill directly (e.g. `/faber-recipe-scale`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
