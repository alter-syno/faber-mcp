# Faber Cycling (`faber-cycling`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Bicycle commuting & maintenance: ergonomic bike fit, chain cleaning/lube, roadside flat fixes, brake tuning, derailleur indexing, bike buying, touring packs, night lights, wet rides, and wheel checks.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-cycling`](./skills/faber-cycling/SKILL.md) | Faber Cycling Router | Entry point that routes to the matching specialist skill |
| [`faber-bike-fit`](./skills/faber-bike-fit/SKILL.md) | Comfortable DIY Bike Fit & Saddle-Height Check | Adjusts saddle height, fore/aft, handlebar reach, and tire pressure to stop knee pain, numb hands, and sore necks. |
| [`faber-chain-lube`](./skills/faber-chain-lube/SKILL.md) | 5-Minute Drivetrain Clean, Lube & Chain-Wear Check | Keeps chains quiet, shifts crisp, and prevents $150 cassette wear by replacing stretched chains on time (`0.5%` / `0.75%`). |
| [`faber-flat-fix`](./skills/faber-flat-fix/SKILL.md) | Calm 5-Minute Roadside Flat-Tire Repair Guide | Walks through wheel removal, finding the hidden thorn inside the tire, tube swap without pinch-flats, and proper reinflation. |
| [`faber-brake-tune`](./skills/faber-brake-tune/SKILL.md) | Rim & Disc Brake Rub, Squeal & Stopping-Power Tune | Fixes rubbing disc rotors, howling wet brakes, mushy levers, and worn pads safely with clear bike-shop escalation limits. |
| [`faber-gear-index`](./skills/faber-gear-index/SKILL.md) | Crisp Rear Derailleur Indexing & Limit-Screw Tune | Stops chattering chains and missed shifts using barrel-adjuster quarter-turns and safe H/L limit-screw checks. |
| [`faber-bike-buy`](./skills/faber-bike-buy/SKILL.md) | Smart First Commuter, Road, Gravel or Folding Bike Buyer's Guide | Matches bike geometry, frame size, gearing, and component tiers to real roads and budget while avoiding heavy 'bike-shaped objects'. |
| [`faber-tour-pack`](./skills/faber-tour-pack/SKILL.md) | Balanced Bike-Touring & Bikepacking Packing List | Packs repair kit, rain layers, nutrition, and weight-balanced panniers/bags for multi-day rides without overloading the rear wheel. |
| [`faber-night-lights`](./skills/faber-night-lights/SKILL.md) | High-Visibility Night & Dawn Cycling Lighting Setup | Chooses beam patterns (StVZO cutoff vs blinding strobe), lumen targets, backup lights, and reflective placement for safe urban/rural night rides. |
| [`faber-rain-ride`](./skills/faber-rain-ride/SKILL.md) | Wet-Weather & Rain Bike Commuting Survival Guide | Keeps feet/laptop dry, adjusts braking distance and tire PSI for slick roads, and prevents overnight drivetrain rust. |
| [`faber-wheel-true`](./skills/faber-wheel-true/SKILL.md) | Spoke-Tension, Tire-PSI & Pre-Ride ABC Safety Check | Runs the 60-second ABC pre-ride check, calculates optimal tire PSI by rider weight/width, and spots loose spokes before wheels taco. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-cycling`)
- **Local Installer:** Select `faber-cycling` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
