# Faber Shop (`faber-shop`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Smart buying, fake-listing detection, warranty logs, return claims, aisle grocery lists, unit-price math, subscription audits, gifts, secondhand inspections, and size conversions.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-shop`](./skills/faber-shop/SKILL.md) | Faber Shop Router | Entry point that routes to the matching specialist skill |
| [`faber-buy-compare`](./skills/faber-buy-compare/SKILL.md) | Side-by-Side Product Spec, Longevity & TCO Comparison | Compares 2–5 products objectively on real specs, repairability, consumable costs, and total cost of ownership. |
| [`faber-fake-spot`](./skills/faber-fake-spot/SKILL.md) | Counterfeit Listing, Fake Review & Sketchy Store Checker | Audits online product listings, seller profiles, and reviews for counterfeit signals and dropship traps before you pay. |
| [`faber-warranty-log`](./skills/faber-warranty-log/SKILL.md) | Receipt, Serial Number & Warranty Claim Tracker | Builds a clean, searchable home warranty log with expiry alerts, proof-of-purchase checklist, and claim-window tracking. |
| [`faber-return-claim`](./skills/faber-return-claim/SKILL.md) | Refund, Return & Damaged-Parcel Dispute Builder | Writes firm, evidence-backed return/refund requests and escalation scripts for e-commerce platforms, stores, and couriers. |
| [`faber-grocery-list`](./skills/faber-grocery-list/SKILL.md) | Budget-Matched Weekly Grocery List by Store Aisle | Turns meals, pantry leftovers, and a strict budget into an aisle-grouped shopping list with zero waste. |
| [`faber-bulk-math`](./skills/faber-bulk-math/SKILL.md) | True Unit-Price & Shrinkflation Calculator | Compares pack sizes, BOGO promos, and bulk bundles using exact per-100g / per-100ml / per-unit math. |
| [`faber-sub-audit`](./skills/faber-sub-audit/SKILL.md) | Recurring Subscription Audit & Cancel Script Builder | Uncovers forgotten monthly/annual renewals, calculates annual drain, and drafts crisp cancel or retention-discount scripts. |
| [`faber-gift-pick`](./skills/faber-gift-pick/SKILL.md) | Thoughtful, Budget-Capped Gift Finder | Matches real, non-cliché gift ideas to the recipient's actual habits, space, and your strict budget. |
| [`faber-secondhand`](./skills/faber-secondhand/SKILL.md) | Used Electronics, Furniture & Appliance Inspection Guide | Gives a step-by-step physical + software inspection checklist before handing over cash for secondhand items. |
| [`faber-size-fit`](./skills/faber-size-fit/SKILL.md) | Global Shoe & Clothing Size Converter & Fit Guide | Converts US/UK/EU/CM/JP sizes accurately using foot length (cm) and real garment measurements instead of unreliable letter tags. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-shop`)
- **Local Installer:** Select `faber-shop` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
