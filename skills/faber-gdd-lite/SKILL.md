---
name: faber-gdd-lite
description: Distills a game idea into a sharp, buildable one-page GDD with core loop, design pillars, player fantasy, MVP cutline, and scope risks. Part of Faber Games (Game Dev).
---

# One-Page Game Design Document (`faber-gdd-lite`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Distills a game idea into a sharp, buildable one-page GDD with core loop, design pillars, player fantasy, MVP cutline, and scope risks.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for One-Page Game Design Document:
1. Genre & platform: ____
2. Core idea / pitch (1–2 lines): ____
3. Team size & timeline: ____
4. Engine (Godot / Unity / Unreal / Web): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Genre & platform | Required before finalizing | Ask once if missing |
| 2 | Core idea / pitch (1–2 lines) | Required before finalizing | Ask once if missing |
| 3 | Team size & timeline | Required before finalizing | Ask once if missing |
| 4 | Engine (Godot / Unity / Unreal / Web) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Core Loop** | Action → Feedback → Reward → Upgrade/Escalation (≤30 sec repeat) | Verify locally when critical |
| **Design Pillars** | 3 concrete adjectives/rules used to say NO to feature bloat | Verify locally when critical |
| **MVP Cutline** | Playable end-to-end vertical slice covering 1 core loop + win/loss | Verify locally when critical |
| **Scope Kill List** | Explicit 'NOT in v1.0' list (multiplayer, open world, 20 biomes) | Verify locally when critical |
| **Target Session** | Avg run/session length (e.g. 3–5 min mobile, 20–40 min roguelite) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Designing 50 lore pages and item spreadsheets before proving the core 30-second loop is fun.
2. **Avoid:** Adding multiplayer, procedural open-world, or crafting systems to a solo 3-month project.
3. **Avoid:** Writing vague pillars like 'fun and immersive' instead of testable rules ('every hit feels heavy').
4. **Avoid:** No explicit win/loss state or out-of-scope list.

## 7. Pre-Answer Action Checklist

- [ ] Write a 1-sentence high-concept pitch + player fantasy.
- [ ] Define the 30-second core loop and 3 strict design pillars.
- [ ] Lock target controls, camera, art style, and session length.
- [ ] Separate MVP Must-Have vs Post-Launch Nice-to-Have vs Explicitly Cut.
- [ ] Name the top 2 technical/design risks and prototype them first.

## 8. Compact Output Template

```markdown
### One-Page Game Design Document — Summary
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
- `/faber-gdd-lite` — *"Help me with one-page game design document. Ask me the quick questions first."*
- `/faber-gdd-lite` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-gdd-lite` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
