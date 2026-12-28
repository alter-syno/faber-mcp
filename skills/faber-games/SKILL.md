---
name: faber-games
description: Router for Faber Games — picks the right specialist skill across game design docs, balance/economy math, level flow, playtesting, branching dialogue, godot 4 architecture, unity performance, steam pages, game jams, and patch notes.
---

# Faber Games (Router)

> **Category:** Game Dev · **10 specialist skills** · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| One-Page Game Design Document | `faber-gdd-lite` | Distills a game idea into a sharp, buildable one-page GDD with core loop, design pillars, player fantasy, MVP cutline, and scope risks |
| Game Economy, DPS/TTK & Balance Math | `faber-mech-balance` | Builds transparent spreadsheets/formulas for DPS, time-to-kill (TTK), XP curves, gold sinks/faucets, drop rates, and difficulty pacing |
| Level Pacing, Sightlines & Onboarding | `faber-level-flow` | Structures level beat sheets, leading lines, risk/reward loops, safe teaching rooms, and tension-release pacing curves |
| Non-Leading Playtest Script & Bug Template | `faber-playtest-kit` | Prepares quiet, unbiased playtest protocols, observation checklists, post-play questions, and clean reproducible bug-report templates |
| Branching Dialogue & Quest-State Checker | `faber-dialogue-tree` | Writes tight, character-distinct branching NPC dialogue with clean state flags, dead-end checks, and bark/skip support |
| Godot 4 Scene, Signal & Autoload Guide | `faber-godot-arch` | Designs clean, decoupled Godot 4 project structure using composition, typed GDScript, signals up / calls down, and lean Autoloads |
| Unity FPS, GC Spike & Draw-Call Audit | `faber-unity-perf` | Diagnoses frame drops, garbage-collection stutters, high draw calls, shader stalls, and physics bloat using Unity Profiler habits |
| Steam Store Page, Tags & Capsule Brief | `faber-steam-page` | Writes punchy Steam short descriptions, tag priority order, feature bullets, capsule art briefs, and trailer hook beats for wishlist conversion |
| 48h / 72h Game Jam Scope Cutter | `faber-game-jam` | Builds a ruthless hour-by-hour game-jam execution plan so teams ship a polished, playable, submitted build on time with sleep intact |
| Player-Friendly Game Patch Notes | `faber-patch-notes` | Transforms raw git commits and balance tweaks into clear, scannable, honest patch notes players actually enjoy reading |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Games task do you need?: [ One-Page / Game / Level / Non-Leading / Branching / Godot / Unity / Steam / 48h / Player-Friendly ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
