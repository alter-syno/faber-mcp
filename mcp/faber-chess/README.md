# Faber Chess (`faber-chess`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Chess improvement: self-guided game postmortems, tactical training, practical opening repertoires, must-know endgames, blunder elimination, time control, pawn structures, study plans, OTB prep, and plateau breaks.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-chess`](./skills/faber-chess/SKILL.md) | Faber Chess Router | Entry point that routes to the matching specialist skill |
| [`faber-game-post`](./skills/faber-game-post/SKILL.md) | Human-First Chess Game Postmortem (Before Engine) | Walks through annotating your own losses WITHOUT Stockfish first so you uncover your real thinking errors, then checks with the engine. |
| [`faber-tactics-plan`](./skills/faber-tactics-plan/SKILL.md) | High-Retention Chess Tactics & Pattern Training Plan | Replaces random blitz puzzle-clicking with spaced motif drilling (forks, pins, skewers, discovered attacks, mate nets) that actually transfers to games. |
| [`faber-opening-rep`](./skills/faber-opening-rep/SKILL.md) | Practical, Low-Memory Opening Repertoire Builder | Builds a clean, cohesive repertoire (1 White setup + 2 Black replies vs `1.e4` & `1.d4`) anchored to plans and pawn structures rather than 20-move memorization. |
| [`faber-endgame-core`](./skills/faber-endgame-core/SKILL.md) | Must-Know Practical Endgames by Rating Tier | Prioritizes the 10 endgames that actually decide 80% of real amateur games (opposition, Lucena/Philidor rooks, active king, passed pawns). |
| [`faber-blunder-fix`](./skills/faber-blunder-fix/SKILL.md) | Pre-Move Blunder-Check & Tilt-Stop System | Cuts 1-move piece hangs by 70% using a fast 5-second Checks-Captures-Threats scan before releasing the piece. |
| [`faber-time-ctrl`](./skills/faber-time-ctrl/SKILL.md) | Smart Chess Clock Management & Time-Trouble Fix | Prevents burning 8 minutes on move 11 and flagging in completely winning positions by budgeting time across game phases. |
| [`faber-pawn-struct`](./skills/faber-pawn-struct/SKILL.md) | Middlegame Plans From Classic Pawn Structures | Teaches how pawn chains dictate exact piece placement, pawn breaks, and which side of the board to attack (Carlsbad, IQP, French, Sicilian). |
| [`faber-study-sched`](./skills/faber-study-sched/SKILL.md) | Realistic Weekly Chess Study Plan (No Burnout) | Splits your actual weekly hours cleanly across playing slow games, self-review, tactics, and endgames matched to your rating band. |
| [`faber-otb-prep`](./skills/faber-otb-prep/SKILL.md) | First Over-the-Board (OTB) Tournament Prep Checklist | Covers FIDE/USCF touch-move rules, clock-pressing etiquette, scoresheet notation, pacing, and between-round recovery. |
| [`faber-elo-plateau`](./skills/faber-elo-plateau/SKILL.md) | Honest Chess Rating-Plateau Diagnostic & 30-Day Reset | Diagnoses WHY your rating has been stuck for months (bullet addiction, zero review, passive play, endgame leaks) and prescribes a targeted 30-day fix. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-chess`)
- **Local Installer:** Select `faber-chess` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
