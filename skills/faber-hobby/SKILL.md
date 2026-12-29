---
name: faber-hobby
description: Entry point and router for Faber Hobby (10 specialist skills) — Everyday leisure & personal fun: book/movie/boardgame pickers, DIY crafts, staycation weekends, beginner sports, 30-day skill plans, journaling prompts, local clubs, and doable bucket lists.
---

# Faber Hobby Router (`faber-hobby`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Real verified titles/authors/rules only (zero hallucinated books/movies), budget-respectful gear tiers, beginner-friendly progression.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday leisure & personal fun: book/movie/boardgame pickers, DIY crafts, staycation weekends, beginner sports, 30-day skill plans, journaling prompts, local clubs, and doable bucket lists.

- **Built for:** everyday people looking for great books, movies, board games, weekend crafts, casual sports, 30-day skills, and local hobby clubs.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-book-pick` | Personalized Book Picker (Zero Generic Bestseller Slop) | Recommends 3–5 real, verified books tightly matched to your mood, pacing, and past favorites. |
| `faber-movie-night` | Group & Family Movie Night Picker | Finds 3–5 real movies or mini-series that satisfy mixed group tastes, runtime caps, and content-rating boundaries. |
| `faber-boardgame-pick` | Board & Card Game Picker by Group, Age & Time | Matches real tabletop games to your exact player count, rules complexity, play time, and budget. |
| `faber-diy-craft` | Beginner Weekend DIY Craft & Upcycling Planner | Plans an achievable 2–4 hour craft or upcycling project with exact materials, tool list, safety notes, and step sequence. |
| `faber-weekend-plan` | Low-Cost Weekend & Staycation Itinerary Builder | Designs a refreshing Saturday–Sunday plan (solo, couple, or family) matched to budget, energy, and local weather. |
| `faber-sport-start` | Beginner Casual Sport Starter & First-Month Ramp-Up | Gives plain rules, minimal starter gear (no upsell), and a safe 4-week ramp-up for running, badminton, swimming, pickleball, cycling, etc. |
| `faber-skill-30day` | Realistic 30-Day Beginner Skill Plan | Turns any personal curiosity (touch-typing, sketching, chess, Rubik's cube, basic cooking, ukulele) into a concrete 30-day practice ladder. |
| `faber-journal-prompt` | Non-Cliché Journaling & Memory-Keeping Prompts | Generates sharp, grounded reflection prompts for self-clarity, creative ideas, or capturing everyday family memories. |
| `faber-club-start` | Local Book Club, Run Group or Hobby Meetup Starter | Plans a low-stress, sustainable neighborhood or online hobby group (format, invite message, first-meetup agenda, zero drama). |
| `faber-bucket-plan` | Doable Bucket-List & Year-Experiences Planner | Turns a vague 'someday' wishlist into 3 concrete, budgeted, calendar-scheduled experiences you will actually do this year. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-hobby` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Hobby task do you need?
1. `faber-book-pick` — Personalized Book Picker (Zero Generic Bestseller Slop)
2. `faber-movie-night` — Group & Family Movie Night Picker
3. `faber-boardgame-pick` — Board & Card Game Picker by Group, Age & Time
4. `faber-diy-craft` — Beginner Weekend DIY Craft & Upcycling Planner
5. `faber-weekend-plan` — Low-Cost Weekend & Staycation Itinerary Builder
6. `faber-sport-start` — Beginner Casual Sport Starter & First-Month Ramp-Up
7. `faber-skill-30day` — Realistic 30-Day Beginner Skill Plan
8. `faber-journal-prompt` — Non-Cliché Journaling & Memory-Keeping Prompts
9. `faber-club-start` — Local Book Club, Run Group or Hobby Meetup Starter
10. `faber-bucket-plan` — Doable Bucket-List & Year-Experiences Planner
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
- `/faber-hobby` — *"Help me choose the right Faber Hobby skill. Ask me quick interactive questions first."*
- `/faber-book-pick` — *"Run personalized book picker (zero generic bestseller slop) with real verified baselines."*
- `/faber-bucket-plan` — *"Walk me through doable bucket-list & year-experiences planner step by step."*
