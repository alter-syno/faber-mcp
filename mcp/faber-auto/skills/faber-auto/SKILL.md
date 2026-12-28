---
name: faber-auto
description: Router for Faber Auto — picks the right specialist skill across used-car buying checks, maintenance schedules, obd-ii codes, tire/noise diagnostics, fuel tracking, quote checks, evs, moto gear, and accident prep.
---

# Faber Auto (Router)

> **Category:** Automotive · **10 specialist skills** · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Used Car & Motorcycle Inspection Guide | `faber-car-buy` | Structured pre-purchase inspection checklist covering title/vin, odometer red flags, rust, flood clues, cold-start test, and PPI tips |
| Vehicle Maintenance Interval Schedule | `faber-maint-sched` | Builds a clear OEM-style service schedule for oil, filters, brake fluid, coolant, transmission fluid, belts, spark plugs, and tires |
| OBD-II Check-Engine Code Explainer | `faber-obd-decode` | Decodes SAE J2012 OBD-II trouble codes (P/B/C/U) into plain language, severity, common root causes, and cheap checks before replacing parts |
| Tire Tread, PSI, Alignment & Wear Guide | `faber-tire-care` | Reads tire wear patterns, checks safe tread depth and cold PSI, verifies DOT age, and advises rotation/alignment/replacement |
| Car & Bike Noise & Vibration Guide | `faber-noise-diag` | Narrows down squeals, grinds, knocks, clunks, hums, and vibrations by speed, braking, turning, and engine RPM |
| Fuel Efficiency & Cost-per-km Tracker | `faber-fuel-log` | Tracks real full-tank-to-full-tank fuel economy (km/L, L/100km, MPG), cost per km, and flags sudden drops caused by maintenance issues |
| Mechanic Repair Quote Sanity Check | `faber-quote-check` | Reviews repair quotes line by line to separate urgent safety items, fair labor/parts markups, duplicates, and optional upsells |
| EV Charging, Wallbox & Battery Health | `faber-ev-guide` | Plans realistic home EV charging, Level 1/2 wiring basics, fast-charging curves, range math, and long-term battery-health habits |
| Motorcycle Protective Gear & Rain Kit | `faber-moto-gear` | Guides helmet safety certifications, jacket/glove/boot abrasion ratings, fit checks, and wet-weather visibility gear for riders |
| Roadside Accident Steps & Claim Prep | `faber-accident-kit` | Step-by-step immediate safety, medical, photo-documentation, police-report, and insurance-claim checklist after a crash |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Auto task do you need?: [ Used / Vehicle / OBD-II / Tire / Car / Fuel / Mechanic / EV / Motorcycle / Roadside ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
