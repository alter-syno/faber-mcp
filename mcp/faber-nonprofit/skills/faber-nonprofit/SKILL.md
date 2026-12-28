---
name: faber-nonprofit
description: Router for Faber Nonprofit — picks the right specialist skill across grant drafts, donor/sponsor pitches, volunteer rosters, impact reports, fundraisers, board packs, outreach mous, beneficiary surveys, event safety, and org budgets.
---

# Faber Nonprofit (Router)

> **Category:** Community · **10 specialist skills** · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Grant Proposal & Logic Model Draft | `faber-grant-draft` | Structures clear, funder-aligned grant proposals with problem statement, verified data, SMART objectives, logic model, and budget narrative |
| Sponsor & Donor Outreach Letters | `faber-donor-pitch` | Drafts concise, human sponsorship and donor letters with concrete impact tiers, authentic ask, and easy next steps — zero guilt-trip filler |
| Volunteer Roles, Rosters & Briefings | `faber-volunteer-plan` | Builds practical volunteer role descriptions, staggered shift rosters, check-in sheets, and 5-minute day-of safety briefings |
| Annual & Project Impact Report Outline | `faber-impact-report` | Turns real verified program data, finances, and beneficiary stories into an honest, scannable donor/community impact report |
| Community Fundraiser Campaign Plan | `faber-fundraiser` | Plans realistic crowdfunding or community fundraising drives with net-goal math, milestones, promotion calendar, and public transparency logs |
| Clean Board Meeting Packet & Resolutions | `faber-board-pack` | Assembles concise pre-read board packets with agenda, decision items, financial snapshot, risk flags, and formal resolution templates |
| Community Notice & Partnership MOU Draft | `faber-outreach-kit` | Drafts clear community/barangay announcements and straightforward plain-language partnership MOU outlines (non-legal draft) |
| Respectful Intake & Feedback Survey | `faber-beneficiary` | Designs dignified, minimal-data participant intake forms and quick post-program feedback surveys that respect privacy and accessibility |
| Community Event Safety & Backup Plan | `faber-event-safety` | Builds a practical safety checklist covering crowd flow, exits, first-aid station, electrical cords, heat/hydration, weather backup, and lost-child plan |
| Program vs Admin Nonprofit Budget | `faber-org-budget` | Builds transparent annual or project budgets separating restricted vs unrestricted funds, direct program vs admin costs, and cash reserves |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Nonprofit task do you need?: [ Grant / Sponsor / Volunteer / Annual / Community / Clean / Community / Respectful / Community / Program ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
