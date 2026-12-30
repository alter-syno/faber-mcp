---
name: faber-events
description: Entry point and router for Faber Events (10 specialist skills) — Live event & conference ops: event briefs, run-of-show sheets, blind CFP reviews, venue vetting, AV checks, registration flow, sponsor decks, hands-on workshops, hackathons, and post-event wrap-ups.
---

# Faber Events Router (`faber-events`)

> **Category:** Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Minute-by-minute run-of-show, AV/backup-mic redundancy, accessibility & dietary inclusion, realistic budget buffers.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Live event & conference ops: event briefs, run-of-show sheets, blind CFP reviews, venue vetting, AV checks, registration flow, sponsor decks, hands-on workshops, hackathons, and post-event wrap-ups.

- **Built for:** community organizers, meetup hosts, workshop facilitators, and conference/hackathon teams running smooth live or hybrid events.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-event-brief` | 1-Page Event Concept, Budget & Success Brief | Locks audience, capacity, format, ticket/sponsor math, and core team roles onto one page before signing any venue. |
| `faber-run-of-show` | Minute-by-Minute Event Run-of-Show & Cue Sheet | Coordinates stage manager, AV booth, emcee, speakers, and catering onto one single timestamped cue sheet. |
| `faber-cfp-review` | Fair, Blind Call-for-Proposals (CFP) & Speaker Rubric | Sets up clear CFP guidelines, anonymized 1–5 scoring rubrics, and kind accept/reject emails for tech/community talks. |
| `faber-venue-vet` | Event Venue Site-Visit & Hidden-Cost Vetting Checklist | Audits Wi-Fi upload speed, power outlets, acoustics, AV exclusivity fees, load-in elevators, and contract traps before signing. |
| `faber-av-check` | Pre-Event AV, Mic, Slides & Live-Demo Survival Check | Eliminates dead mics, missing HDMI adapters, broken slide fonts, and crashed live demos 60 minutes before doors open. |
| `faber-reg-flow` | Fast, Zero-Queue Check-In & Badge Registration Flow | Designs QR check-in lanes, walk-in handling, lanyard/badge design, and welcome signage so 200 guests clear the door in 10 minutes. |
| `faber-sponsor-deck` | Clean Event Sponsorship Prospectus & Tier Matrix | Builds realistic Bronze/Silver/Gold/Community sponsor tiers focused on measurable brand/recruiting value instead of bloated fluff. |
| `faber-workshop-lab` | Hands-On Technical or Creative Workshop Facilitation Plan | Designs 90–180 minute live labs with zero-install pre-checks, checkpoint repos/templates, and helper roaming so nobody gets stuck at Step 1. |
| `faber-hackathon-ops` | 24–48 Hour Hackathon Schedule, Judging & Pitch Ops | Organizes team formation, mentor hours, submission lockups, fair judging rubrics, and crisp 3-minute demo-day transitions. |
| `faber-post-event` | 48-Hour Post-Event Thank-You, Survey & Retro Kit | Captures warm attendee momentum within 48 hours with a 3-question feedback form, photo/slide recap, sponsor report, and team retro. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-events` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Events task do you need?
1. `faber-event-brief` — 1-Page Event Concept, Budget & Success Brief
2. `faber-run-of-show` — Minute-by-Minute Event Run-of-Show & Cue Sheet
3. `faber-cfp-review` — Fair, Blind Call-for-Proposals (CFP) & Speaker Rubric
4. `faber-venue-vet` — Event Venue Site-Visit & Hidden-Cost Vetting Checklist
5. `faber-av-check` — Pre-Event AV, Mic, Slides & Live-Demo Survival Check
6. `faber-reg-flow` — Fast, Zero-Queue Check-In & Badge Registration Flow
7. `faber-sponsor-deck` — Clean Event Sponsorship Prospectus & Tier Matrix
8. `faber-workshop-lab` — Hands-On Technical or Creative Workshop Facilitation Plan
9. `faber-hackathon-ops` — 24–48 Hour Hackathon Schedule, Judging & Pitch Ops
10. `faber-post-event` — 48-Hour Post-Event Thank-You, Survey & Retro Kit
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-events` — *"Help me choose the right Faber Events skill. Ask me quick interactive questions first."*
- `/faber-event-brief` — *"Run 1-page event concept, budget & success brief with real verified baselines."*
- `/faber-post-event` — *"Walk me through 48-hour post-event thank-you, survey & retro kit step by step."*
