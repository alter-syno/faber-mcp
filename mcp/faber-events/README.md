# Faber Events (`faber-events`)

> **Work Suite · 11 Skills** (1 router + 10 specialists)
> Live event & conference ops: event briefs, run-of-show sheets, blind CFP reviews, venue vetting, AV checks, registration flow, sponsor decks, hands-on workshops, hackathons, and post-event wrap-ups.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-events`](./skills/faber-events/SKILL.md) | Faber Events Router | Entry point that routes to the matching specialist skill |
| [`faber-event-brief`](./skills/faber-event-brief/SKILL.md) | 1-Page Event Concept, Budget & Success Brief | Locks audience, capacity, format, ticket/sponsor math, and core team roles onto one page before signing any venue. |
| [`faber-run-of-show`](./skills/faber-run-of-show/SKILL.md) | Minute-by-Minute Event Run-of-Show & Cue Sheet | Coordinates stage manager, AV booth, emcee, speakers, and catering onto one single timestamped cue sheet. |
| [`faber-cfp-review`](./skills/faber-cfp-review/SKILL.md) | Fair, Blind Call-for-Proposals (CFP) & Speaker Rubric | Sets up clear CFP guidelines, anonymized 1–5 scoring rubrics, and kind accept/reject emails for tech/community talks. |
| [`faber-venue-vet`](./skills/faber-venue-vet/SKILL.md) | Event Venue Site-Visit & Hidden-Cost Vetting Checklist | Audits Wi-Fi upload speed, power outlets, acoustics, AV exclusivity fees, load-in elevators, and contract traps before signing. |
| [`faber-av-check`](./skills/faber-av-check/SKILL.md) | Pre-Event AV, Mic, Slides & Live-Demo Survival Check | Eliminates dead mics, missing HDMI adapters, broken slide fonts, and crashed live demos 60 minutes before doors open. |
| [`faber-reg-flow`](./skills/faber-reg-flow/SKILL.md) | Fast, Zero-Queue Check-In & Badge Registration Flow | Designs QR check-in lanes, walk-in handling, lanyard/badge design, and welcome signage so 200 guests clear the door in 10 minutes. |
| [`faber-sponsor-deck`](./skills/faber-sponsor-deck/SKILL.md) | Clean Event Sponsorship Prospectus & Tier Matrix | Builds realistic Bronze/Silver/Gold/Community sponsor tiers focused on measurable brand/recruiting value instead of bloated fluff. |
| [`faber-workshop-lab`](./skills/faber-workshop-lab/SKILL.md) | Hands-On Technical or Creative Workshop Facilitation Plan | Designs 90–180 minute live labs with zero-install pre-checks, checkpoint repos/templates, and helper roaming so nobody gets stuck at Step 1. |
| [`faber-hackathon-ops`](./skills/faber-hackathon-ops/SKILL.md) | 24–48 Hour Hackathon Schedule, Judging & Pitch Ops | Organizes team formation, mentor hours, submission lockups, fair judging rubrics, and crisp 3-minute demo-day transitions. |
| [`faber-post-event`](./skills/faber-post-event/SKILL.md) | 48-Hour Post-Event Thank-You, Survey & Retro Kit | Captures warm attendee momentum within 48 hours with a 3-question feedback form, photo/slide recap, sponsor report, and team retro. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-events`)
- **Local Installer:** Select `faber-events` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
