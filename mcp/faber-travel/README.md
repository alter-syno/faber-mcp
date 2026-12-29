# Faber Travel (`faber-travel`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Stress-free trip planning: neighborhood itineraries, visa prep, airline-weight packing, all-in flight comparisons, daily budgets, local transit, solo safety, layovers, jet lag, and offline trip backups.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-travel`](./skills/faber-travel/SKILL.md) | Faber Travel Router | Entry point that routes to the matching specialist skill |
| [`faber-itinerary`](./skills/faber-itinerary/SKILL.md) | Neighborhood-Clustered Day-by-Day Trip Itinerary | Groups sights, meals, and rest breaks geographically so you spend your trip exploring instead of stuck in cross-town traffic. |
| [`faber-visa-prep`](./skills/faber-visa-prep/SKILL.md) | Tourist Visa Document Checklist & Timeline Builder | Organizes financial, employment, itinerary, and passport requirements cleanly ahead of embassy/VFS appointments (not legal immigration advice). |
| [`faber-pack-list`](./skills/faber-pack-list/SKILL.md) | Weather, Activity & Airline-Weight Packing List | Builds a tight, zero-bloat packing checklist matched to forecast temperatures, airline carry-on limits, and laundry access. |
| [`faber-flight-cmp`](./skills/faber-flight-cmp/SKILL.md) | True All-In Flight Cost & Layover Comparator | Compares 2–4 flight options honestly by adding baggage fees, seat fees, airport transfers, and risky connection times. |
| [`faber-travel-budget`](./skills/faber-travel-budget/SKILL.md) | Realistic Daily Travel Budget & Emergency-Buffer Planner | Estimates lodging, local transit, meals, tickets, SIM/eSIM, and a 15% contingency buffer in local + home currency. |
| [`faber-transit-nav`](./skills/faber-transit-nav/SKILL.md) | Local Metro, Airport Train & Offline-Map Setup Guide | Maps the fastest airport-to-hotel transfer, IC/transit cards, rideshare apps, and offline navigation before you land. |
| [`faber-solo-safety`](./skills/faber-solo-safety/SKILL.md) | Practical Solo-Traveler Safety & Scam-Prevention Plan | Builds calm, confident solo-travel habits for lodging checks, night transit, check-ins, and common tourist scams without paranoia. |
| [`faber-layover`](./skills/faber-layover/SKILL.md) | 4–12 Hour Airport Layover Rest or Mini-City Planner | Decides honestly whether you have enough safe buffer to leave the airport or how to recharge comfortably airside. |
| [`faber-jetlag`](./skills/faber-jetlag/SKILL.md) | Light-Exposure, Meal & Sleep-Shift Jet-Lag Schedule | Builds a simple 3-day pre-flight and arrival light/meal/caffeine plan matched to eastward vs westward time-zone jumps. |
| [`faber-trip-backup`](./skills/faber-trip-backup/SKILL.md) | Offline Travel Documents & Emergency Backup Kit | Creates a compact offline phone + paper backup kit so a lost phone, dead battery, or missing wallet doesn't derail your trip. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-travel`)
- **Local Installer:** Select `faber-travel` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
