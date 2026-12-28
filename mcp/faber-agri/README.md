# Faber Agri

<img src="./icons/logo.svg" alt="Faber Agri" width="56" height="56" />

**Soil health, planting calendars, hydroponics, organic pest care, drip irrigation, composting, containers, livestock logs, and farm yield tracking.**

- **Category:** Agriculture
- **Skills:** **11** (1 router `faber-agri` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-agri`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-agri`](./skills/faber-agri/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-agri` |
| [`faber-soil-check`](./skills/faber-soil-check/SKILL.md) | Soil pH, Drainage & Organic Amendments | `https://fabermcp.vercel.app/mcp/faber-soil-check` |
| [`faber-crop-cal`](./skills/faber-crop-cal/SKILL.md) | Planting, Sun & Harvest Calendar | `https://fabermcp.vercel.app/mcp/faber-crop-cal` |
| [`faber-hydro-setup`](./skills/faber-hydro-setup/SKILL.md) | Hydroponics Kratky, DWC & NFT Setup | `https://fabermcp.vercel.app/mcp/faber-hydro-setup` |
| [`faber-pest-id`](./skills/faber-pest-id/SKILL.md) | Organic Pest & Disease IPM Diagnosis | `https://fabermcp.vercel.app/mcp/faber-pest-id` |
| [`faber-drip-plan`](./skills/faber-drip-plan/SKILL.md) | Low-Water Drip Irrigation Layout | `https://fabermcp.vercel.app/mcp/faber-drip-plan` |
| [`faber-seed-start`](./skills/faber-seed-start/SKILL.md) | Seed Germination & Transplant Guide | `https://fabermcp.vercel.app/mcp/faber-seed-start` |
| [`faber-compost-fix`](./skills/faber-compost-fix/SKILL.md) | Compost Troubleshooting & C:N Ratios | `https://fabermcp.vercel.app/mcp/faber-compost-fix` |
| [`faber-container-grow`](./skills/faber-container-grow/SKILL.md) | Small-Space Balcony & Pot Gardening | `https://fabermcp.vercel.app/mcp/faber-container-grow` |
| [`faber-livestock-log`](./skills/faber-livestock-log/SKILL.md) | Livestock Feed, Vaccine & Flock Records | `https://fabermcp.vercel.app/mcp/faber-livestock-log` |
| [`faber-farm-yield`](./skills/faber-farm-yield/SKILL.md) | Harvest Weight, Spoilage & Break-Even Tracker | `https://fabermcp.vercel.app/mcp/faber-farm-yield` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-agri` or any specialist skill directly (e.g. `/faber-soil-check`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
