# Faber Outdoor (`faber-outdoor`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Hiking, camping & trail safety: hike plans, camp packing, Ten Essentials, offline trail navigation, water treatment, Leave No Trace, camp cooking, weather turnarounds, pack-weight trims, and solo trail safety.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-outdoor`](./skills/faber-outdoor/SKILL.md) | Faber Outdoor Router | Entry point that routes to the matching specialist skill |
| [`faber-hike-plan`](./skills/faber-hike-plan/SKILL.md) | Realistic Day-Hike Route, Elevation & Turnaround Plan | Estimates true hiking time (Naismith's Rule), water/calorie needs, sunset buffer, and hard turnaround time. |
| [`faber-camp-pack`](./skills/faber-camp-pack/SKILL.md) | Car-Camping vs Backpacking Zero-Forget Packing List | Builds a tight shelter, sleep-system, kitchen, and clothing checklist matched to overnight low temperatures. |
| [`faber-ten-essen`](./skills/faber-ten-essen/SKILL.md) | The Ten Essentials Tailored to Your Trail | Adapts the classic Mountaineers Ten Essentials (navigation, headlamp, sun, first aid, knife, fire, shelter, extra food/water/clothes) to your exact trip. |
| [`faber-trail-nav`](./skills/faber-trail-nav/SKILL.md) | Offline Trail Maps, GPX & Basic Compass Navigation | Sets up offline topo maps (AllTrails/Gaia/Organic Maps), power management, and quick junction checks so you never take a wrong fork. |
| [`faber-water-treat`](./skills/faber-water-treat/SKILL.md) | Safe Backcountry Water Sizing & Treatment Guide | Calculates realistic liters-per-hour water carry and explains boiling, hollow-fiber filters, and chemical treatment per CDC standards. |
| [`faber-leave-no-trace`](./skills/faber-leave-no-trace/SKILL.md) | Practical Leave No Trace (LNT) Trail & Camp Ethics | Applies all 7 LNT principles concretely (pack out ALL trash incl. fruit peels, proper cathole distance, campfires, wildlife distance). |
| [`faber-camp-cook`](./skills/faber-camp-cook/SKILL.md) | Simple, High-Calorie Camp & Trail Meal Planner | Plans lightweight, low-dishwashing camp meals with exact fuel estimates and wildlife-safe food storage. |
| [`faber-weather-turn`](./skills/faber-weather-turn/SKILL.md) | Mountain Weather Shifts, Lightning & Turnaround Protocol | Gives clear objective go/turn-back rules for incoming thunderheads, ridge lightning, sudden fog, flash floods, and hypothermia. |
| [`faber-gear-weight`](./skills/faber-gear-weight/SKILL.md) | Practical Backpack Weight-Shaving Audit (Zero Ultralight Snobbery) | Trims 3–5 kg off a heavy pack fast by auditing the Big 3 (pack, shelter, sleep) and eliminating 'just-in-case' duplicates. |
| [`faber-solo-trail`](./skills/faber-solo-trail/SKILL.md) | Calm, Responsible Solo-Hiking Safety Checklist | Sets up check-in protocols, realistic trail selection, wildlife awareness, and emergency comms for confident solo day hikes. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-outdoor`)
- **Local Installer:** Select `faber-outdoor` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
