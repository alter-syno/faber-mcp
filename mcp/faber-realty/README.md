# Faber Realty

<img src="./icons/logo.svg" alt="Faber Realty" width="56" height="56" />

**Property inspections, renovation scopes, contractor vetting, paint/tile calculators, rental yield, mortgages, layouts, tenant screening, and HOA permits.**

- **Category:** Property
- **Skills:** **11** (1 router `faber-realty` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-realty`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-realty`](./skills/faber-realty/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-realty` |
| [`faber-house-walk`](./skills/faber-house-walk/SKILL.md) | Pre-Purchase & Move-In Property Check | `https://fabermcp.vercel.app/mcp/faber-house-walk` |
| [`faber-reno-scope`](./skills/faber-reno-scope/SKILL.md) | Renovation Scope, BOQ & Milestones | `https://fabermcp.vercel.app/mcp/faber-reno-scope` |
| [`faber-contractor-vet`](./skills/faber-contractor-vet/SKILL.md) | Contractor Bid Comparison & Vetting | `https://fabermcp.vercel.app/mcp/faber-contractor-vet` |
| [`faber-paint-calc`](./skills/faber-paint-calc/SKILL.md) | Wall Area, Primer & Paint Gallon Calc | `https://fabermcp.vercel.app/mcp/faber-paint-calc` |
| [`faber-tile-calc`](./skills/faber-tile-calc/SKILL.md) | Tile Area, Waste Factor & Adhesive Calc | `https://fabermcp.vercel.app/mcp/faber-tile-calc` |
| [`faber-rent-yield`](./skills/faber-rent-yield/SKILL.md) | Rental Cashflow, Yield & Cap-Rate Calc | `https://fabermcp.vercel.app/mcp/faber-rent-yield` |
| [`faber-mortgage-cmp`](./skills/faber-mortgage-cmp/SKILL.md) | Mortgage Amortization & Payoff Compare | `https://fabermcp.vercel.app/mcp/faber-mortgage-cmp` |
| [`faber-room-layout`](./skills/faber-room-layout/SKILL.md) | Room Layout, Clearance & Lighting Plan | `https://fabermcp.vercel.app/mcp/faber-room-layout` |
| [`faber-tenant-screen`](./skills/faber-tenant-screen/SKILL.md) | Fair Tenant Checklist & Move-In Log | `https://fabermcp.vercel.app/mcp/faber-tenant-screen` |
| [`faber-hoa-prep`](./skills/faber-hoa-prep/SKILL.md) | Condo / HOA Renovation Permit Prep | `https://fabermcp.vercel.app/mcp/faber-hoa-prep` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-realty` or any specialist skill directly (e.g. `/faber-house-walk`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
