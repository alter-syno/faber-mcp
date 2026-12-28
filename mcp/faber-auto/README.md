# Faber Auto

<img src="./icons/logo.svg" alt="Faber Auto" width="56" height="56" />

**Used-car buying checks, maintenance schedules, OBD-II codes, tire/noise diagnostics, fuel tracking, quote checks, EVs, moto gear, and accident prep.**

- **Category:** Automotive
- **Skills:** **11** (1 router `faber-auto` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-auto`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-auto`](./skills/faber-auto/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-auto` |
| [`faber-car-buy`](./skills/faber-car-buy/SKILL.md) | Used Car & Motorcycle Inspection Guide | `https://fabermcp.vercel.app/mcp/faber-car-buy` |
| [`faber-maint-sched`](./skills/faber-maint-sched/SKILL.md) | Vehicle Maintenance Interval Schedule | `https://fabermcp.vercel.app/mcp/faber-maint-sched` |
| [`faber-obd-decode`](./skills/faber-obd-decode/SKILL.md) | OBD-II Check-Engine Code Explainer | `https://fabermcp.vercel.app/mcp/faber-obd-decode` |
| [`faber-tire-care`](./skills/faber-tire-care/SKILL.md) | Tire Tread, PSI, Alignment & Wear Guide | `https://fabermcp.vercel.app/mcp/faber-tire-care` |
| [`faber-noise-diag`](./skills/faber-noise-diag/SKILL.md) | Car & Bike Noise & Vibration Guide | `https://fabermcp.vercel.app/mcp/faber-noise-diag` |
| [`faber-fuel-log`](./skills/faber-fuel-log/SKILL.md) | Fuel Efficiency & Cost-per-km Tracker | `https://fabermcp.vercel.app/mcp/faber-fuel-log` |
| [`faber-quote-check`](./skills/faber-quote-check/SKILL.md) | Mechanic Repair Quote Sanity Check | `https://fabermcp.vercel.app/mcp/faber-quote-check` |
| [`faber-ev-guide`](./skills/faber-ev-guide/SKILL.md) | EV Charging, Wallbox & Battery Health | `https://fabermcp.vercel.app/mcp/faber-ev-guide` |
| [`faber-moto-gear`](./skills/faber-moto-gear/SKILL.md) | Motorcycle Protective Gear & Rain Kit | `https://fabermcp.vercel.app/mcp/faber-moto-gear` |
| [`faber-accident-kit`](./skills/faber-accident-kit/SKILL.md) | Roadside Accident Steps & Claim Prep | `https://fabermcp.vercel.app/mcp/faber-accident-kit` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-auto` or any specialist skill directly (e.g. `/faber-car-buy`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
