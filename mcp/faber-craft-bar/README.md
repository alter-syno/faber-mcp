# Faber Craft Bar (`faber-craft-bar`)

> **Food & Craft Suite · 11 Skills** (1 router + 10 specialists)
> Sensory kitchen & beverage craft: espresso dialing, pour-over tuning, tea steeping, coffee water, bean selection, craft mocktails, cheese boards, spice blends, whetstone knife sharpening, and cast-iron care.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-craft-bar`](./skills/faber-craft-bar/SKILL.md) | Faber Craft Bar Router | Entry point that routes to the matching specialist skill |
| [`faber-espresso-dial`](./skills/faber-espresso-dial/SKILL.md) | Espresso Dial-In & Taste Troubleshooting Matrix | Fixes sour, bitter, watery, or channeling espresso shots by changing ONE variable at a time (dose, yield, grind, time). |
| [`faber-pourover-fix`](./skills/faber-pourover-fix/SKILL.md) | V60, AeroPress & French Press Ratio & Drawdown Fixer | Tunes filter coffee recipes with exact gram ratios, water temperatures, bloom timing, and grind adjustments. |
| [`faber-tea-steep`](./skills/faber-tea-steep/SKILL.md) | Precision Loose-Leaf Tea Steeping & Gongfu Guide | Matches exact water temperature, leaf-to-water ratio, and re-steep times for green, white, oolong, black, herbal, and pu-erh teas. |
| [`faber-coffee-water`](./skills/faber-coffee-water/SKILL.md) | Brewing Water Mineral Balance & Machine Scale Prevention | Optimizes water hardness and alkalinity for sweeter coffee/tea while protecting espresso boilers from scale damage. |
| [`faber-bean-pick`](./skills/faber-bean-pick/SKILL.md) | Coffee Bean Label Decoder, Roast Date & Storage Guide | Decodes origin, processing (washed/natural/honey), roast date, and airtight storage so you stop buying stale supermarket beans. |
| [`faber-mocktail-bal`](./skills/faber-mocktail-bal/SKILL.md) | Craft Zero-Proof Mocktail Balance & Recipe Builder | Builds complex, adult zero-proof drinks using real acid, sweet, bitter/tannic, aroma, and dilution balance — not sugary soda punch. |
| [`faber-cheese-pair`](./skills/faber-cheese-pair/SKILL.md) | Balanced Cheese & Grazing Board Planner by Budget | Designs crowd-pleasing cheese and snack boards balanced across soft/hard/aged textures, salt, sweet, crunch, and exact per-person portions. |
| [`faber-spice-blend`](./skills/faber-spice-blend/SKILL.md) | Custom Pantry Spice Blend, Dry Rub & Blooming Guide | Builds balanced homemade spice rubs, curries, and seasoning blends using whole-spice toasting and exact salt ratios. |
| [`faber-knife-sharpen`](./skills/faber-knife-sharpen/SKILL.md) | Whetstone Knife Sharpening & Blade-Care Guide | Teaches exact sharpening angles (15° Japanese vs 20° Western), burr detection, honing vs sharpening, and cutting-board care. |
| [`faber-cast-iron`](./skills/faber-cast-iron/SKILL.md) | Cast Iron & Carbon Steel Seasoning, Cooking & De-Rusting | Demystifies non-stick seasoning polymerization, heat control, safe soap cleaning, and restoring rusty skillets cleanly. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-craft-bar`)
- **Local Installer:** Select `faber-craft-bar` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
