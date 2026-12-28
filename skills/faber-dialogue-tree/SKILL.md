---
name: faber-dialogue-tree
description: Writes tight, character-distinct branching NPC dialogue with clean state flags, dead-end checks, and bark/skip support. Part of Faber Games (Game Dev).
---

# Branching Dialogue & Quest-State Checker (`faber-dialogue-tree`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Writes tight, character-distinct branching NPC dialogue with clean state flags, dead-end checks, and bark/skip support.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Branching Dialogue & Quest-State Checker:
1. Characters & distinct voice traits: ____
2. Scene goal / quest beat: ____
3. Branches & state flags needed: ____
4. Format (Ink / Yarn / JSON / Godot / text): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Characters & distinct voice traits | Required before finalizing | Ask once if missing |
| 2 | Scene goal / quest beat | Required before finalizing | Ask once if missing |
| 3 | Branches & state flags needed | Required before finalizing | Ask once if missing |
| 4 | Format (Ink / Yarn / JSON / Godot / text) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Line Length Cap** | Max 1–2 short lines per text box (~60–110 chars) | Verify locally when critical |
| **Meaningful Choice** | Each branch shifts tone, info, relationship, OR quest state | Verify locally when critical |
| **Dead-End Check** | Every node exits cleanly to another node, action, or END | Verify locally when critical |
| **Flag Naming** | Consistent snake_case: `met_blacksmith`, `quest_bridge_fixed` | Verify locally when critical |
| **Voice Test** | Strip speaker names — can you still tell who is talking? | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Illusion-of-choice menus offering 3 differently worded buttons that trigger the exact same reply.
2. **Avoid:** Exposition dumps ('As you know, 300 years ago...') before players care about the world.
3. **Avoid:** Missing fallback branch when players arrive in an unexpected quest order.
4. **Avoid:** All NPCs sounding like the exact same polite essay writer.

## 7. Pre-Answer Action Checklist

- [ ] Give each character 1–2 concrete speech habits (vocabulary, rhythm, worldview).
- [ ] Draft scene states/flags and exit conditions BEFORE writing prose.
- [ ] Trim every bubble to punchy speakable lines (read aloud!).
- [ ] Verify every flag toggle, prerequisite, and return-visit greeting.
- [ ] Test full loop including cancel/decline paths and re-talking.

## 8. Compact Output Template

```markdown
### Branching Dialogue & Quest-State Checker — Summary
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
- `/faber-dialogue-tree` — *"Help me with branching dialogue & quest-state checker. Ask me the quick questions first."*
- `/faber-dialogue-tree` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-dialogue-tree` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
