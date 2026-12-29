# Faber Commute (`faber-commute`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Everyday getting-around ops: route comparisons, compact commute kits, road-trip plans, fair fuel splits, rain/flood commutes, late-night safety, airport flows, parking plans, ride safety, and lost-bag claims.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-commute`](./skills/faber-commute/SKILL.md) | Faber Commute Router | Entry point that routes to the matching specialist skill |
| [`faber-route-plan`](./skills/faber-route-plan/SKILL.md) | Rush-Hour Commute Route & Mode Comparator | Compares 2–4 real commute options (train, bus, car, moto, carpool, shifted departure) by door-to-door time, monthly cost, and stress. |
| [`faber-commute-kit`](./skills/faber-commute-kit/SKILL.md) | Compact Everyday Commute Bag Essentials | Curates a lightweight, zero-bloat daily bag kit covering rain, dead phone, minor headaches, and surprise delays. |
| [`faber-roadtrip-plan`](./skills/faber-roadtrip-plan/SKILL.md) | Safe Road-Trip Stops, Offline Maps & Car Prep Plan | Plans realistic driving legs, fuel/rest stops, toll RFID/cash prep, and quick pre-trip tire/fluid checks. |
| [`faber-fuel-split`](./skills/faber-fuel-split/SKILL.md) | Fair Group Road-Trip Gas, Toll & Parking Split Calculator | Calculates transparent, drama-free per-person road-trip shares with exact math and optional driver-wear adjustment. |
| [`faber-rain-commute`](./skills/faber-rain-commute/SKILL.md) | Heavy-Rain & Flood-Safe Commute Survival Plan | Protects laptops/phones, prevents soaked shoes, and sets clear flood-safety and stranded-commute fallback rules. |
| [`faber-night-safe`](./skills/faber-night-safe/SKILL.md) | Practical Late-Night Transit & Rideshare Safety Routine | Sets calm, repeatable personal safety habits for late-night shifts, airport arrivals, and evening commutes. |
| [`faber-airport-flow`](./skills/faber-airport-flow/SKILL.md) | Calm Airport Check-In, Security & Gate Timing Plan | Maps exact arrival buffers, online check-in, security-tray prep, and gate boarding flow so you never sprint down Terminal 3. |
| [`faber-parking-plan`](./skills/faber-parking-plan/SKILL.md) | Mall, Event & Airport Parking Strategy & Exit Saver | Cuts circling time, prevents 'where did I park?' panic, and avoids 45-minute post-concert garage gridlock. |
| [`faber-ride-safety`](./skills/faber-ride-safety/SKILL.md) | Rideshare, Taxi, Carpool & Long-Distance Bus Safety Check | Covers practical safety checks for Grab/Uber, metered cabs, provincial buses, and carpools. |
| [`faber-luggage-claim`](./skills/faber-luggage-claim/SKILL.md) | Lost or Delayed Airline Baggage Claim & Compensation Kit | Walks through exact airport-desk PIR filing, essential-purchase receipts, and Montreal Convention/airline reimbursement claims. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-commute`)
- **Local Installer:** Select `faber-commute` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
