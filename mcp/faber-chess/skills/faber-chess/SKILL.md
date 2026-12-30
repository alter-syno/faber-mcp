---
name: faber-chess
description: Entry point and router for Faber Chess (10 specialist skills) — Chess improvement: self-guided game postmortems, tactical training, practical opening repertoires, must-know endgames, blunder elimination, time control, pawn structures, study plans, OTB prep, and plateau breaks.
---

# Faber Chess Router (`faber-chess`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Honest calculation without engine-memorization crutches, concrete tactical/endgame fundamentals, realistic study ratios.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Chess improvement: self-guided game postmortems, tactical training, practical opening repertoires, must-know endgames, blunder elimination, time control, pawn structures, study plans, OTB prep, and plateau breaks.

- **Built for:** improving chess players (400–2000 Elo) reviewing games, fixing blunders, studying endgames, and breaking rating plateaus.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-game-post` | Human-First Chess Game Postmortem (Before Engine) | Walks through annotating your own losses WITHOUT Stockfish first so you uncover your real thinking errors, then checks with the engine. |
| `faber-tactics-plan` | High-Retention Chess Tactics & Pattern Training Plan | Replaces random blitz puzzle-clicking with spaced motif drilling (forks, pins, skewers, discovered attacks, mate nets) that actually transfers to games. |
| `faber-opening-rep` | Practical, Low-Memory Opening Repertoire Builder | Builds a clean, cohesive repertoire (1 White setup + 2 Black replies vs `1.e4` & `1.d4`) anchored to plans and pawn structures rather than 20-move memorization. |
| `faber-endgame-core` | Must-Know Practical Endgames by Rating Tier | Prioritizes the 10 endgames that actually decide 80% of real amateur games (opposition, Lucena/Philidor rooks, active king, passed pawns). |
| `faber-blunder-fix` | Pre-Move Blunder-Check & Tilt-Stop System | Cuts 1-move piece hangs by 70% using a fast 5-second Checks-Captures-Threats scan before releasing the piece. |
| `faber-time-ctrl` | Smart Chess Clock Management & Time-Trouble Fix | Prevents burning 8 minutes on move 11 and flagging in completely winning positions by budgeting time across game phases. |
| `faber-pawn-struct` | Middlegame Plans From Classic Pawn Structures | Teaches how pawn chains dictate exact piece placement, pawn breaks, and which side of the board to attack (Carlsbad, IQP, French, Sicilian). |
| `faber-study-sched` | Realistic Weekly Chess Study Plan (No Burnout) | Splits your actual weekly hours cleanly across playing slow games, self-review, tactics, and endgames matched to your rating band. |
| `faber-otb-prep` | First Over-the-Board (OTB) Tournament Prep Checklist | Covers FIDE/USCF touch-move rules, clock-pressing etiquette, scoresheet notation, pacing, and between-round recovery. |
| `faber-elo-plateau` | Honest Chess Rating-Plateau Diagnostic & 30-Day Reset | Diagnoses WHY your rating has been stuck for months (bullet addiction, zero review, passive play, endgame leaks) and prescribes a targeted 30-day fix. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-chess` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Chess task do you need?
1. `faber-game-post` — Human-First Chess Game Postmortem (Before Engine)
2. `faber-tactics-plan` — High-Retention Chess Tactics & Pattern Training Plan
3. `faber-opening-rep` — Practical, Low-Memory Opening Repertoire Builder
4. `faber-endgame-core` — Must-Know Practical Endgames by Rating Tier
5. `faber-blunder-fix` — Pre-Move Blunder-Check & Tilt-Stop System
6. `faber-time-ctrl` — Smart Chess Clock Management & Time-Trouble Fix
7. `faber-pawn-struct` — Middlegame Plans From Classic Pawn Structures
8. `faber-study-sched` — Realistic Weekly Chess Study Plan (No Burnout)
9. `faber-otb-prep` — First Over-the-Board (OTB) Tournament Prep Checklist
10. `faber-elo-plateau` — Honest Chess Rating-Plateau Diagnostic & 30-Day Reset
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
- `/faber-chess` — *"Help me choose the right Faber Chess skill. Ask me quick interactive questions first."*
- `/faber-game-post` — *"Run human-first chess game postmortem (before engine) with real verified baselines."*
- `/faber-elo-plateau` — *"Walk me through honest chess rating-plateau diagnostic & 30-day reset step by step."*
