---
name: faber-realty
description: Router for Faber Realty — picks the right specialist skill across property inspections, renovation scopes, contractor vetting, paint/tile calculators, rental yield, mortgages, layouts, tenant screening, and hoa permits.
---

# Faber Realty (Router)

> **Category:** Property · **10 specialist skills** · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Pre-Purchase & Move-In Property Check | `faber-house-walk` | Guides room-by-room inspection of structure, moisture/leaks, roof, electrical panel, plumbing pressure, windows, and drainage before buying or signing a lease |
| Renovation Scope, BOQ & Milestones | `faber-reno-scope` | Turns vague renovation wishes into a structured Bill of Quantities (BOQ), exclusions list, milestone payment schedule, and change-order rule |
| Contractor Bid Comparison & Vetting | `faber-contractor-vet` | Normalizes 2–4 contractor bids side-by-side so apples-to-apples pricing, licenses, warranties, and red flags pop out immediately |
| Wall Area, Primer & Paint Gallon Calc | `faber-paint-calc` | Calculates net paintable area (subtracting doors/windows), primer needs, coat count, gallon/liter quantities, and supply checklist |
| Tile Area, Waste Factor & Adhesive Calc | `faber-tile-calc` | Computes exact tile box counts, waste margin by layout pattern, thinset adhesive bags, grout kg, spacers, and waterproofing needs |
| Rental Cashflow, Yield & Cap-Rate Calc | `faber-rent-yield` | Evaluates rental properties honestly using gross/net yield, vacancy loss, HOA, taxes, insurance, maintenance reserve, cap rate, and cash-on-cash return |
| Mortgage Amortization & Payoff Compare | `faber-mortgage-cmp` | Compares fixed vs floating rates, loan tenors (10/15/20/30 yr), total interest paid, upfront fees, and extra-principal payoff savings |
| Room Layout, Clearance & Lighting Plan | `faber-room-layout` | Plans functional furniture clearances, walking paths, door swings, layered lighting, and power outlet positions before buying or wiring |
| Fair Tenant Checklist & Move-In Log | `faber-tenant-screen` | Creates an objective, consistent, non-discriminatory rental screening scorecard, reference-call questions, and move-in condition inventory |
| Condo / HOA Renovation Permit Prep | `faber-hoa-prep` | Organizes condo/subdivision renovation permits, contractor gate passes, work-hour rules, refundable bond checks, and neighbor notices |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Realty task do you need?: [ Pre-Purchase / Renovation / Contractor / Wall / Tile / Rental / Mortgage / Room / Fair / Condo ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
