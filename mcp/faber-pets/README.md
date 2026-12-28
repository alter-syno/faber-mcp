# Faber Pets

<img src="./icons/logo.svg" alt="Faber Pets" width="56" height="56" />

**Vet-prep symptom logs, safe feeding & toxins, dog training, cat enrichment, puppy checklists, grooming, travel, aquariums, budgets, and sitter sheets.**

- **Category:** Pets
- **Skills:** **11** (1 router `faber-pets` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-pets`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-pets`](./skills/faber-pets/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-pets` |
| [`faber-pet-vet-prep`](./skills/faber-pet-vet-prep/SKILL.md) | Vet Visit Symptom Log & Questions | `https://fabermcp.vercel.app/mcp/faber-pet-vet-prep` |
| [`faber-pet-food`](./skills/faber-pet-food/SKILL.md) | Safe Pet Portions, Transitions & Toxins | `https://fabermcp.vercel.app/mcp/faber-pet-food` |
| [`faber-dog-train`](./skills/faber-dog-train/SKILL.md) | Positive Dog Training & Behavior Plans | `https://fabermcp.vercel.app/mcp/faber-dog-train` |
| [`faber-cat-enrich`](./skills/faber-cat-enrich/SKILL.md) | Cat Litter-Box Fixes & Indoor Enrichment | `https://fabermcp.vercel.app/mcp/faber-cat-enrich` |
| [`faber-puppy-check`](./skills/faber-puppy-check/SKILL.md) | First-30-Days Puppy Checklist | `https://fabermcp.vercel.app/mcp/faber-puppy-check` |
| [`faber-pet-groom`](./skills/faber-pet-groom/SKILL.md) | Coat, Nail, Ear & Dental Care Guide | `https://fabermcp.vercel.app/mcp/faber-pet-groom` |
| [`faber-pet-travel`](./skills/faber-pet-travel/SKILL.md) | Pet Road & Flight Travel Checklist | `https://fabermcp.vercel.app/mcp/faber-pet-travel` |
| [`faber-aquarium-cycle`](./skills/faber-aquarium-cycle/SKILL.md) | Aquarium Nitrogen Cycle & Stocking Check | `https://fabermcp.vercel.app/mcp/faber-aquarium-cycle` |
| [`faber-pet-budget`](./skills/faber-pet-budget/SKILL.md) | Monthly Pet Cost & Emergency Fund Plan | `https://fabermcp.vercel.app/mcp/faber-pet-budget` |
| [`faber-pet-sitter`](./skills/faber-pet-sitter/SKILL.md) | One-Page Pet Sitter Handoff Sheet | `https://fabermcp.vercel.app/mcp/faber-pet-sitter` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-pets` or any specialist skill directly (e.g. `/faber-pet-vet-prep`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
