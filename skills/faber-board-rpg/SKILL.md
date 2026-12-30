---
name: faber-board-rpg
description: Entry point and router for Faber Board & RPG (10 specialist skills) — Tabletop design, mini-painting & RPG hosting: board-game prototypes, probability/economy math, clear rulebooks, miniature priming/painting/basing, RPG Session Zero, pacing, solo board gaming, and game nights.
---

# Faber Board & RPG Router (`faber-board-rpg`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Rapid paper prototyping, crisp rulebook structure, thin-paint acrylic layers, Session-Zero table safety & clear pacing.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Tabletop design, mini-painting & RPG hosting: board-game prototypes, probability/economy math, clear rulebooks, miniature priming/painting/basing, RPG Session Zero, pacing, solo board gaming, and game nights.

- **Built for:** indie board-game designers, tabletop miniature painters, RPG game masters, and game-night hosts building fun, tight tabletop experiences.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-bg-proto` | Fast Index-Card Board Game Prototype & Playtest Plan | Gets a playable board or card game onto the table in 2 hours using index cards and coins before spending a dollar on art. |
| `faber-bg-math` | Board Game Dice, Card Odds & Point-Economy Balance | Calculates dice distributions (`2d6` bell curve vs `1d20` flat), draw probabilities, and action-point value curves to kill broken runaway strategies. |
| `faber-rulebook` | Clear, Teachable Tabletop Rulebook Structure & Edit | Organizes board-game rules in true teaching order (Theme → Goal → Setup → Turn Loop → End/Scoring) with visual examples and zero ambiguity. |
| `faber-mini-prime` | Smooth Miniature Prep, Mold-Line Cleanup & Priming | Eliminates chalky fuzzy primer, visible mold lines, and peeling paint on plastic, resin, and metal tabletop minis. |
| `faber-mini-paint` | Crisp Beginner-to-Tabletop Miniature Painting Workflow | Guides two-thin-coats acrylic control, wet palettes, wash/drybrush contrast, and clean tabletop-ready finishes without perfection paralysis. |
| `faber-mini-base` | Fast, Story-Rich Miniature Basing & Varnish Protection | Turns plain black plastic discs into cohesive stone, mud, grass, or sci-fi bases in 5 minutes and seals paint against table handling. |
| `faber-rpg-zero` | Smooth Tabletop RPG Session Zero & Table Alignment Sheet | Aligns campaign tone, scheduling rules, character ties, and comfort boundaries in 45 minutes so campaigns actually survive past Session 3. |
| `faber-rpg-pacing` | High-Energy RPG Session Pacing, Spotlight & Combat Speed | Keeps tabletop sessions punchy, gives quiet players natural spotlight moments, and cuts sluggish 90-minute combat rounds in half. |
| `faber-solo-board` | Curated Solo Board Gaming & Low-Setup Table Guide | Matches genuinely rewarding solo tabletop games (built-in automas, beat-your-score, or campaign puzzles) to your actual table space and setup patience. |
| `faber-game-night` | Zero-Stress Board Game Night Hosting & Rules-Teach Flow | Picks the right game sequence for mixed experience groups and teaches rules in 5 minutes without losing the table. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-board-rpg` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Board & RPG task do you need?
1. `faber-bg-proto` — Fast Index-Card Board Game Prototype & Playtest Plan
2. `faber-bg-math` — Board Game Dice, Card Odds & Point-Economy Balance
3. `faber-rulebook` — Clear, Teachable Tabletop Rulebook Structure & Edit
4. `faber-mini-prime` — Smooth Miniature Prep, Mold-Line Cleanup & Priming
5. `faber-mini-paint` — Crisp Beginner-to-Tabletop Miniature Painting Workflow
6. `faber-mini-base` — Fast, Story-Rich Miniature Basing & Varnish Protection
7. `faber-rpg-zero` — Smooth Tabletop RPG Session Zero & Table Alignment Sheet
8. `faber-rpg-pacing` — High-Energy RPG Session Pacing, Spotlight & Combat Speed
9. `faber-solo-board` — Curated Solo Board Gaming & Low-Setup Table Guide
10. `faber-game-night` — Zero-Stress Board Game Night Hosting & Rules-Teach Flow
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
- `/faber-board-rpg` — *"Help me choose the right Faber Board & RPG skill. Ask me quick interactive questions first."*
- `/faber-bg-proto` — *"Run fast index-card board game prototype & playtest plan with real verified baselines."*
- `/faber-game-night` — *"Walk me through zero-stress board game night hosting & rules-teach flow step by step."*
