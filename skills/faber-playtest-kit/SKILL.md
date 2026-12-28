---
name: faber-playtest-kit
description: Prepares quiet, unbiased playtest protocols, observation checklists, post-play questions, and clean reproducible bug-report templates. Part of Faber Games (Game Dev).
---

# Non-Leading Playtest Script & Bug Template (`faber-playtest-kit`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Prepares quiet, unbiased playtest protocols, observation checklists, post-play questions, and clean reproducible bug-report templates.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Non-Leading Playtest Script & Bug Template:
1. Build stage (greybox / alpha / demo): ____
2. Specific hypothesis to test: ____
3. Playtest format (in-person / remote video): ____
4. Target audience: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Build stage (greybox / alpha / demo) | Required before finalizing | Ask once if missing |
| 2 | Specific hypothesis to test | Required before finalizing | Ask once if missing |
| 3 | Playtest format (in-person / remote video) | Required before finalizing | Ask once if missing |
| 4 | Target audience | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Silence Rule** | Prompt 'think aloud' only; stay silent when player gets stuck | Verify locally when critical |
| **Observation Signals** | Hesitation >5 s · wrong button presses · rage-quits · skips text | Verify locally when critical |
| **3 Best Questions** | 'What did you think your goal was?' · 'Where were you confused?' · 'What felt best?' | Verify locally when critical |
| **Bug Report Fields** | Title · Severity · Build # · Repro steps · Expected vs Actual · Clip/log | Verify locally when critical |
| **Sample Size** | 5 fresh playtesters catch ~80% of glaring UX/onboarding blockers | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Asking 'Did you like it?' (friends politely say yes and hide real flaws).
2. **Avoid:** Jumping in to say 'oh press Q to dash!' ruins your only chance to spot broken onboarding.
3. **Avoid:** Changing the game based on 1 outlier opinion instead of patterns across 3–5 testers.
4. **Avoid:** Writing 'game broke' bug tickets with zero repro steps or build version.

## 7. Pre-Answer Action Checklist

- [ ] Define 2–3 concrete test questions (e.g. 'can players find the exit without hints?').
- [ ] Prepare clean fresh build + zero-spoilers intro prompt.
- [ ] Record timestamps of every confusion, bug, smile, or frustration.
- [ ] Ask open non-leading wrap-up questions right after play.
- [ ] Group findings by frequency & severity before editing code.

## 8. Compact Output Template

```markdown
### Non-Leading Playtest Script & Bug Template — Summary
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
- `/faber-playtest-kit` — *"Help me with non-leading playtest script & bug template. Ask me the quick questions first."*
- `/faber-playtest-kit` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-playtest-kit` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
