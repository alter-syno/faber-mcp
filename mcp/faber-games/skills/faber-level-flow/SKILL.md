---
name: faber-level-flow
description: Structures level beat sheets, leading lines, risk/reward loops, safe teaching rooms, and tension-release pacing curves. Part of Faber Games (Game Dev).
---

# Level Pacing, Sightlines & Onboarding (`faber-level-flow`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Structures level beat sheets, leading lines, risk/reward loops, safe teaching rooms, and tension-release pacing curves.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Level Pacing, Sightlines & Onboarding:
1. Genre (platformer / FPS / puzzle / RPG / horror): ____
2. Key mechanic introduced: ____
3. Target level duration (min): ____
4. Current layout or struggle: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Genre (platformer / FPS / puzzle / RPG / horror) | Required before finalizing | Ask once if missing |
| 2 | Key mechanic introduced | Required before finalizing | Ask once if missing |
| 3 | Target level duration (min) | Required before finalizing | Ask once if missing |
| 4 | Current layout or struggle | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **4-Beat Teaching** | 1. Safe try → 2. Repeat w/ pressure → 3. Combine/twist → 4. Test | Verify locally when critical |
| **Sightlines** | Landmark/goal visible within 3–5 seconds of spawn/turn | Verify locally when critical |
| **Contrast Guide** | Light/color draws eye toward exit; dim/muted = background | Verify locally when critical |
| **Pacing Wave** | Alternate high-tension beats with short 10–30 s breather/reward beats | Verify locally when critical |
| **Greybox First** | Playtest pure primitive boxes BEFORE spending hours on art | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Explaining a new jump/mechanic via a 4-paragraph popup instead of a safe playable room.
2. **Avoid:** Decorating walls/floors before greybox playtesting — players get stuck and art gets redone twice.
3. **Avoid:** Flat 100% maximum intensity with zero breathers causes player fatigue.
4. **Avoid:** Unintentional identical corridors causing confusion and aimless backtracking.

## 7. Pre-Answer Action Checklist

- [ ] State the 1 core mechanic + emotional goal of the level.
- [ ] Sketch a beat sheet: Spawn → Safe Intro → Twist → Climax → Release.
- [ ] Build greybox with clear metric blocks (jump height/distance, door width).
- [ ] Check sightlines, lighting hierarchy, and distinct landmarks at every junction.
- [ ] Playtest silently: note where players pause, die unfairly, or miss the exit.

## 8. Compact Output Template

```markdown
### Level Pacing, Sightlines & Onboarding — Summary
- **Goal / Context:** <1 concise line>
- **Urgent Flags / Limits:** <None OR exact red flag>

### Key Numbers / Recommendations
| Item | Value / Action | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, legal, medical, structural, or licensed-trade risk:** Tell the user plainly when a licensed electrician, mechanic, vet, engineer, lawyer, doctor, or official agency must inspect or sign off.
- **Related suite router:** Return to `faber-games` when the user's request shifts to another task inside Faber Games.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-level-flow` — *"Help me with level pacing, sightlines & onboarding. Ask me the quick questions first."*
- `/faber-level-flow` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-level-flow` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
