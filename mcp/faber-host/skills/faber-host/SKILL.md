---
name: faber-host
description: Entry point and router for Faber Host (10 specialist skills) — Calm home entertaining: make-ahead dinner menus, table setups, 15-min guest rooms, drink/ice math, natural icebreakers, allergy-safe hosting, kitchen countdowns, overnight guides, playlists, and 20-min cleanups.
---

# Faber Host Router (`faber-host`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** USDA food-holding temp safety (hot ≥60°C / cold ≤4°C, 2-hr rule), realistic portion & ice math, cross-contact allergy safety.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Calm home entertaining: make-ahead dinner menus, table setups, 15-min guest rooms, drink/ice math, natural icebreakers, allergy-safe hosting, kitchen countdowns, overnight guides, playlists, and 20-min cleanups.

- **Built for:** home hosts entertaining friends, family dinners, housewarmings, or overnight guests without kitchen stress.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-dinner-menu` | Make-Ahead Stress-Free Dinner Party Menu Planner | Designs a cohesive menu where 80% is prepped ahead so you actually sit and talk with your guests instead of sweating at the stove. |
| `faber-table-set` | Casual, Buffet & Formal Table Layout & Flow Guide | Plans seating space, serving-dish placement, and buffet traffic flow so guests don't bottle-neck in small dining rooms. |
| `faber-guest-room` | 15-Minute Spare-Room & Guest Bathroom Prep | Covers the tiny high-comfort details that make overnight guests feel genuinely welcomed without hotel extravagance. |
| `faber-drink-calc` | Exact Party Ice, Water, Coffee & Drink Calculator | Calculates realistic non-alcoholic and alcoholic drink + ice totals by guest count, weather, and party hours. |
| `faber-icebreaker` | Natural, Zero-Cringe Group Conversation Starters | Gives warm, low-pressure hosting prompts and light games that help mixed friend/family groups click naturally. |
| `faber-allergy-host` | Safe Allergy, Vegetarian & Halal Guest Hosting Guide | Prevents accidental cross-contact and ensures every guest eats well without feeling like a burden. |
| `faber-prep-countdown` | T-48h to T-0 Kitchen & Hosting Countdown Schedule | Works backward from dinner time so chopping, marinating, chilling drinks, and oven dishes finish smoothly on time. |
| `faber-overnight-host` | Friendly Overnight Guest Welcome Note & Local Guide | Creates a warm 1-page welcome card with Wi-Fi, shower/AC quirks, morning coffee/breakfast setup, and nearby food/transit tips. |
| `faber-party-playlist` | Energy-Arc Dinner & Party Music Flow Planner | Designs a 3-phase music energy curve (arrival warm-up → conversation-friendly dinner → upbeat late evening) without overpowering talk. |
| `faber-cleanup-fast` | 20-Minute Post-Party Reset & Leftover Handoff | Breaks post-party cleanup into a painless 20-minute night-of reset (food safety + soak) and 10-minute morning finish. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-host` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Host task do you need?
1. `faber-dinner-menu` — Make-Ahead Stress-Free Dinner Party Menu Planner
2. `faber-table-set` — Casual, Buffet & Formal Table Layout & Flow Guide
3. `faber-guest-room` — 15-Minute Spare-Room & Guest Bathroom Prep
4. `faber-drink-calc` — Exact Party Ice, Water, Coffee & Drink Calculator
5. `faber-icebreaker` — Natural, Zero-Cringe Group Conversation Starters
6. `faber-allergy-host` — Safe Allergy, Vegetarian & Halal Guest Hosting Guide
7. `faber-prep-countdown` — T-48h to T-0 Kitchen & Hosting Countdown Schedule
8. `faber-overnight-host` — Friendly Overnight Guest Welcome Note & Local Guide
9. `faber-party-playlist` — Energy-Arc Dinner & Party Music Flow Planner
10. `faber-cleanup-fast` — 20-Minute Post-Party Reset & Leftover Handoff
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
- `/faber-host` — *"Help me choose the right Faber Host skill. Ask me quick interactive questions first."*
- `/faber-dinner-menu` — *"Run make-ahead stress-free dinner party menu planner with real verified baselines."*
- `/faber-cleanup-fast` — *"Walk me through 20-minute post-party reset & leftover handoff step by step."*
