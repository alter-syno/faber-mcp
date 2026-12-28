---
name: faber-pets
description: Router for Faber Pets — picks the right specialist skill across vet-prep symptom logs, safe feeding & toxins, dog training, cat enrichment, puppy checklists, grooming, travel, aquariums, budgets, and sitter sheets.
---

# Faber Pets (Router)

> **Category:** Pets · **10 specialist skills** · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Vet Visit Symptom Log & Questions | `faber-pet-vet-prep` | Organizes symptoms, timeline, diet, meds, and urgent red flags into a concise one-page vet handoff sheet (non-diagnostic) |
| Safe Pet Portions, Transitions & Toxins | `faber-pet-food` | Estimates daily calorie ranges, builds 7–10 day food transitions, and flags common toxic human foods for dogs and cats |
| Positive Dog Training & Behavior Plans | `faber-dog-train` | Creates short, reward-based training progressions for potty, crate, loose-leash walking, recall, sit/stay, and impulse control |
| Cat Litter-Box Fixes & Indoor Enrichment | `faber-cat-enrich` | Solves litter-box avoidance, scratching furniture, nighttime zoomies, and boredom with feline-friendly home setups |
| First-30-Days Puppy Checklist | `faber-puppy-check` | Builds a calm first-month setup covering puppy-proofing, feeding/potty schedule, vet vaccine reminders, socialization, and alone-time practice |
| Coat, Nail, Ear & Dental Care Guide | `faber-pet-groom` | Sets a safe, breed-appropriate grooming cadence covering brushing, bathing, nail trims, ear checks, and daily dental care |
| Pet Road & Flight Travel Checklist | `faber-pet-travel` | Plans safe car or airline pet travel covering crash-tested carriers, health certificates, ID/microchip, hydration, and stress prep |
| Aquarium Nitrogen Cycle & Stocking Check | `faber-aquarium-cycle` | Walks through fishless nitrogen cycling, water parameter testing, safe water changes, and realistic bioload stocking checks |
| Monthly Pet Cost & Emergency Fund Plan | `faber-pet-budget` | Builds a transparent monthly and annual pet budget covering food, preventives, grooming, vaccines, licensing, and vet emergency savings |
| One-Page Pet Sitter Handoff Sheet | `faber-pet-sitter` | Generates a clear, printable emergency and daily-care instruction sheet for pet sitters, boarding staff, or family helpers |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Pets task do you need?: [ Vet / Safe / Positive / Cat / First-30-Days / Coat, / Pet / Aquarium / Monthly / One-Page ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
