# Faber Baking (`faber-baking`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Artisan bread & pastry science: baker's percentages, sourdough starter care, bulk fermentation, crumb diagnosis, croissant lamination, choux troubleshooting, chocolate tempering, oven spring, flour blends, and bakery schedules.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-baking`](./skills/faber-baking/SKILL.md) | Faber Baking Router | Entry point that routes to the matching specialist skill |
| [`faber-baker-pct`](./skills/faber-baker-pct/SKILL.md) | Baker's Percentage Formula & Hydration Calculator | Converts any bread/pastry recipe into exact gram-based baker's percentages (`Total Flour = 100%`) for effortless scaling and hydration tuning. |
| [`faber-starter-care`](./skills/faber-starter-care/SKILL.md) | Healthy Sourdough Starter Maintenance & Revival Guide | Builds, feeds, revives sluggish/acidic starters, and manages low-waste fridge storage cleanly. |
| [`faber-bulk-ferm`](./skills/faber-bulk-ferm/SKILL.md) | Temperature-Driven Bulk Fermentation Timing Guide | Stops under-proofed gummy bricks and over-proofed flat pancakes by reading dough temperature (`DDT`) and volume rise instead of blind clock times. |
| [`faber-crumb-read`](./skills/faber-crumb-read/SKILL.md) | Sourdough & Bread Crumb Diagnostic (Under vs Over-Proofed) | Diagnoses fool's crumb, giant cavern tunnels, gummy bottom bands, and flat frisbees from crumb description and recipe notes. |
| [`faber-lamination`](./skills/faber-lamination/SKILL.md) | Crisp Croissant & Puff-Pastry Lamination Temperature Guide | Prevents butter shattering and melting during lock-in and folds by matching butter plasticity (`14–16°C`) to cold dough. |
| [`faber-choux-fix`](./skills/faber-choux-fix/SKILL.md) | Hollow, Crisp Choux Pastry (Profiteroles / Éclairs) Troubleshooter | Nails panade drying, exact 'V-ribbon' egg consistency, and steam-vent baking so puffs stay tall and crisp instead of collapsing. |
| [`faber-choc-temper`](./skills/faber-choc-temper/SKILL.md) | Glossy, Snap-Ready Chocolate Tempering Guide (Seeding / Sous-Vide) | Explains exact cocoa-butter Form V crystal curves for dark, milk, and white chocolate with zero chalky bloom. |
| [`faber-oven-spring`](./skills/faber-oven-spring/SKILL.md) | Maximum Artisan Bread Oven Spring, Steam & Scoring | Delivers dramatic bakery ears and blistered thin crusts in a regular home oven using Dutch ovens, steam trays, and 30° shallow blade scoring. |
| [`faber-flour-blend`](./skills/faber-flour-blend/SKILL.md) | Flour Protein, Whole-Grain & Local Substitution Guide | Adapts recipes cleanly across bread flour (12–14%), all-purpose (10–11.5%), cake flour (7–9%), whole wheat, and rye without guessing. |
| [`faber-pastry-sched`](./skills/faber-pastry-sched/SKILL.md) | Stress-Free Home Bakery & Multi-Batch Prep Schedule | Sequences overnight cold-ferments, make-ahead fillings, oven-temperature blocks, and packaging for weekend cottage-bakery orders. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-baking`)
- **Local Installer:** Select `faber-baking` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
