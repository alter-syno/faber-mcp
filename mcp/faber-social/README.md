# Faber Social (`faber-social`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Real-life messaging & etiquette: tone checks, non-cliché congrats & condolences, graceful RSVPs, group plans, polite favors, kind declines, neighbor notes, dates, and family coordination.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-social`](./skills/faber-social/SKILL.md) | Faber Social Router | Entry point that routes to the matching specialist skill |
| [`faber-msg-tone`](./skills/faber-msg-tone/SKILL.md) | Text & Email Tone Checker Before You Hit Send | Checks if a draft message sounds harsh, passive-aggressive, needy, or confusing and offers 2–3 natural rewrites. |
| [`faber-congrats-note`](./skills/faber-congrats-note/SKILL.md) | Genuine Wedding, Graduation, Birthday & Milestone Notes | Writes warm, specific congratulatory messages and cards grounded in real details — zero Hallmark clichés. |
| [`faber-condolence`](./skills/faber-condolence/SKILL.md) | Warm, Respectful Sympathy & Condolence Messages | Helps write sincere, gentle messages after a loss, illness, or hard setback without awkward platitudes. |
| [`faber-rsvp-reply`](./skills/faber-rsvp-reply/SKILL.md) | Graceful RSVP Accept, Decline & Running-Late Replies | Drafts clear, considerate replies for weddings, parties, dinners, and last-minute schedule changes. |
| [`faber-group-plan`](./skills/faber-group-plan/SKILL.md) | Chaos-Free Group Outing, Dinner & Bill-Split Coordinator | Turns messy 30-message group chats into a clean 2-option poll, finalized plan, and fair bill-split summary. |
| [`faber-favor-ask`](./skills/faber-favor-ask/SKILL.md) | Polite, Low-Pressure Favor, Referral & Extension Requests | Writes clear, respectful asks that make it easy for the other person to say yes — or comfortably say no. |
| [`faber-polite-no`](./skills/faber-polite-no/SKILL.md) | Kind, Firm Declines for Invites, Loans & Extra Work | Crafts respectful, guilt-free 'no' messages for unwanted invitations, money loans, or boundary-pushing requests. |
| [`faber-neighbor-msg`](./skills/faber-neighbor-msg/SKILL.md) | Calm, Friendly Neighbor & Roommate Issue Messages | Addresses noise, parking, pets, trash, or shared-area friction neighbor-to-neighbor without starting a war. |
| [`faber-date-plan`](./skills/faber-date-plan/SKILL.md) | Thoughtful, Budget-Friendly Date & Anniversary Planner | Plans memorable, low-stress dates tailored to both people's vibe, budget, weather, and travel time. |
| [`faber-family-coord`](./skills/faber-family-coord/SKILL.md) | Family Gathering, Potluck & Holiday Logistics Planner | Organizes guest counts, potluck dish assignments, budgets, and hosting timelines so one person doesn't burn out doing everything. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-social`)
- **Local Installer:** Select `faber-social` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
