# Faber Home (`faber-home`)

> **Home & DIY Suite · 11 Skills** (1 router + 10 specialists)
> Practical home care & savings: aircon care/sizing, plumbing basics, electric-bill audits, mold fixes, household pest IPM, appliance triage, water heaters, stain removal, decluttering, and moving checklists.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-home`](./skills/faber-home/SKILL.md) | Faber Home Router | Entry point that routes to the matching specialist skill |
| [`faber-ac-care`](./skills/faber-ac-care/SKILL.md) | Aircon Sizing (HP/BTU), Cleaning & Inverter Bill-Saving Guide | Sizes AC units accurately by room area/heat load, sets cleaning cadences, and optimizes inverter settings to cut monthly electric bills. |
| [`faber-plumb-fix`](./skills/faber-plumb-fix/SKILL.md) | Everyday Plumbing Triage & Shutoff-Valve Guide | Diagnoses running toilets, slow drains, dripping faucets, and low pressure with safe DIY steps and clear 'call a plumber' limits. |
| [`faber-elec-bill`](./skills/faber-elec-bill/SKILL.md) | Electric Bill & Phantom-Load kWh Cost Breakdown | Calculates exact monthly cost per appliance (`Watts × Hours ÷ 1000 × Rate`), spots bill-spike culprits, and ranks highest-ROI savings. |
| [`faber-mold-fix`](./skills/faber-mold-fix/SKILL.md) | Humidity Control & Safe Household Mold Remediation | Diagnoses moisture sources (condensation, leaks, poor airflow) and gives safe cleaning steps + strict limits when professional remediation is required. |
| [`faber-pest-home`](./skills/faber-pest-home/SKILL.md) | Safe Home IPM for Ants, Roaches, Mosquitoes & Termites | Uses Integrated Pest Management (sanitation, sealing entry points, targeted baits) safely around kids and pets. |
| [`faber-appliance-diag`](./skills/faber-appliance-diag/SKILL.md) | Fridge, Washer, Dryer & Microwave Symptom Triage | Walks through safe external checks (power, filters, leveling, seals, error codes) and draws a hard safety line on high-voltage/sealed-system repairs. |
| [`faber-water-heater`](./skills/faber-water-heater/SKILL.md) | Tank & Tankless Water Heater Maintenance & Safety | Covers safe thermostat temps, sediment flushing, breaker/ELCB checks, and sizing for electric/gas tank or multipoint heaters. |
| [`faber-laundry-stain`](./skills/faber-laundry-stain/SKILL.md) | Fabric-Safe Stain Removal & Care Decoder | Matches exact stain chemistry (coffee, grease, blood, ink, mud, sweat, rust) to the right fabric-safe removal sequence. |
| [`faber-declutter`](./skills/faber-declutter/SKILL.md) | 1-Hour Room-by-Room Declutter & Donation Sprint | Clears one high-stress area cleanly in 60 minutes without turning the whole house upside down. |
| [`faber-move-check`](./skills/faber-move-check/SKILL.md) | Stress-Free Moving, Packing & Utility Transfer Plan | Organizes a 4-week-to-moving-day timeline, room-coded box labeling, essentials overnight bag, and move-in inspection log. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-home`)
- **Local Installer:** Select `faber-home` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
