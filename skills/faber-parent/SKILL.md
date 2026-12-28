---
name: faber-parent
description: Router for Faber Parent — picks the right specialist skill across homework coaching, screen-time rules, chore charts, bedtime routines, kids parties, child-proofing, allowance lessons, rainy-day games, school prep, and teen chats.
---

# Faber Parent (Router)

> **Category:** Parenting · **10 specialist skills** · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Age-Appropriate Homework Coach | `faber-study-buddy` | Coaches kids through homework using hints, simple examples, and encouragement — never dumping finished answers to copy |
| Family Screen-Time Agreement | `faber-screen-rules` | Creates a fair, realistic family media plan covering daily limits, device-free zones, parental controls, and co-viewing — without constant yelling |
| Age-Based Chore & Responsibility Chart | `faber-chore-chart` | Builds a simple, fair, age-appropriate household chore system that builds competence without turning home into a battlefield |
| Calm Kids Bedtime Routine Builder | `faber-sleep-routine` | Designs a predictable, low-friction 20–35 minute bedtime wind-down sequence matched to toddlers, school-age kids, or teens |
| Kids Birthday Plan & Safe Snacks | `faber-party-kids` | Plans a joyful, low-stress, allergy-aware birthday party with simple timeline, budget, 3 games, and realistic cleanup |
| Room-by-Room Child-Proofing Check | `faber-child-proof` | Audits home safety hazards from a toddler's eye level (choking, tipping furniture, cords, chemicals, water, burns, windows, stairs) |
| Kids Money: Save, Spend & Give Plan | `faber-allowance-edu` | Turns weekly pocket money into a hands-on lesson covering Save/Spend/Give jars, small goal tracking, smart trade-offs, and patience |
| Zero-Screen Indoor Kids Activities | `faber-activity-rain` | Generates quick, low-mess, zero-screen games, DIY crafts, safe science experiments, and indoor movement ideas from household items |
| Back-to-School & Morning Routine Prep | `faber-school-prep` | Builds a smooth supply checklist, allergy-safe lunchbox rotation, uniform prep, and calm timed morning routine so school days aren't chaotic |
| Respectful Teen Conversation Starters | `faber-teen-chat` | Crafts calm, non-interrogating scripts for hard talks with teens (boundaries, friendships, online safety, stress, school pressure, money) |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Parent task do you need?: [ Age-Appropriate / Family / Age-Based / Calm / Kids / Room-by-Room / Kids / Zero-Screen / Back-to-School / Respectful ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
