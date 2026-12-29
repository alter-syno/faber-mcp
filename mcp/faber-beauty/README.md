# Faber Beauty (`faber-beauty`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> No-hype everyday grooming & care (non-medical): 3-step skincare, label/combo checks, humid-weather SPF, hair/scalp basics, budget shelf trims, fragrance picks, 5-min makeup, salon briefs, and carry-on toiletries.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-beauty`](./skills/faber-beauty/SKILL.md) | Faber Beauty Router | Entry point that routes to the matching specialist skill |
| [`faber-skin-routine`](./skills/faber-skin-routine/SKILL.md) | Simple 3-Step Skincare Routine by Skin Type & Budget | Builds a calm, realistic Cleanser → Moisturizer → Sunscreen routine with zero unnecessary 10-step bloat (non-medical). |
| [`faber-ingred-check`](./skills/faber-ingred-check/SKILL.md) | Skincare Label Decoder & Active-Combo Conflict Checker | Reads pasted ingredient lists in plain English and flags irritation-prone active stacking before you burn your skin barrier. |
| [`faber-sunscreen-pick`](./skills/faber-sunscreen-pick/SKILL.md) | Humid-Weather Broad-Spectrum SPF & Reapplication Guide | Explains SPF, PA++++/UVA, chemical vs mineral filters, exact 2-finger dosage, and zero white-cast tips for everyday wear. |
| [`faber-hair-type`](./skills/faber-hair-type/SKILL.md) | Hair-Type Wash Cadence, Conditioning & Heat-Care Guide | Tailors wash frequency, detangling, and heat protection to straight, wavy, curly, coily, fine, or color-treated hair. |
| [`faber-scalp-care`](./skills/faber-scalp-care/SKILL.md) | Everyday Oily/Dry Scalp & Buildup Routine (Non-Medical) | Separates simple product buildup or mild flakes from persistent scalp conditions that need a dermatologist. |
| [`faber-groom-budget`](./skills/faber-groom-budget/SKILL.md) | Budget Grooming & Skincare Shelf Trimmer | Cuts a cluttered, expensive 10-product routine down to 4 effective, affordable staples that actually get used. |
| [`faber-fragrance-pick`](./skills/faber-fragrance-pick/SKILL.md) | Weather & Occasion Fragrance Picker (EDT / EDP / Notes) | Helps pick versatile, non-overpowering scents matched to tropical heat, offices, evenings, and budget without blind-buy regret. |
| [`faber-makeup-basic`](./skills/faber-makeup-basic/SKILL.md) | 5-Minute Everyday & Video-Call Makeup Guide | Creates a fast, natural, minimal-product routine (even complexion, brows, lip/cheek tint) suited to humid weather or Zoom calls. |
| [`faber-salon-brief`](./skills/faber-salon-brief/SKILL.md) | Clear Barber & Hair-Stylist Communication Brief | Helps you bring the right reference photos and describe exact length, layers, bangs, and maintenance level so you stop leaving with regret cuts. |
| [`faber-travel-toiletries`](./skills/faber-travel-toiletries/SKILL.md) | Leak-Proof 100 ml Carry-On Toiletry Kit | Packs skincare, hair, and dental essentials cleanly inside one 1-liter airport liquid bag with zero mid-flight explosions. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-beauty`)
- **Local Installer:** Select `faber-beauty` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
