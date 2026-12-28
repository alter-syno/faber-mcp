---
name: faber-patch-notes
description: Transforms raw git commits and balance tweaks into clear, scannable, honest patch notes players actually enjoy reading. Part of Faber Games (Game Dev).
---

# Player-Friendly Game Patch Notes (`faber-patch-notes`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Transforms raw git commits and balance tweaks into clear, scannable, honest patch notes players actually enjoy reading.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Player-Friendly Game Patch Notes:
1. Version number & date: ____
2. Raw commit/change list: ____
3. Known issues remaining: ____
4. Tone (crisp serious / warm indie): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Version number & date | Required before finalizing | Ask once if missing |
| 2 | Raw commit/change list | Required before finalizing | Ask once if missing |
| 3 | Known issues remaining | Required before finalizing | Ask once if missing |
| 4 | Tone (crisp serious / warm indie) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Structure** | TL;DR Highlights → New → Balance (w/ brief why) → Fixes → Known Issues | Verify locally when critical |
| **Quantify Changes** | Always give before→after ('Damage 12 → 15', not 'buffed slightly') | Verify locally when critical |
| **Reading Time** | Keep most minor patches skimmable in 30–60 seconds | Verify locally when critical |
| **Honesty** | List known issues & workaround transparently | Verify locally when critical |
| **CTA** | Short feedback/bug-report link at bottom | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Dumping raw internal git commit hashes or jargon ('refactored EnemyPoolManager class').
2. **Avoid:** Hiding nerfs inside vague lines like 'adjusted weapon tuning'.
3. **Avoid:** Claiming a crash is 'fixed' without verifying on the live build.
4. **Avoid:** Walls of unbroken paragraphs with no bold headers or bullet grouping.

## 7. Pre-Answer Action Checklist

- [ ] Group raw changes into New / Balance / Improvements / Bug Fixes / Known Issues.
- [ ] Translate technical commits into exact player-visible behavior.
- [ ] Add concrete numbers (`+20%`, `3.0 s → 2.2 s`) on balance changes.
- [ ] Include 1-line rationale for major nerfs/reworks.
- [ ] Close with version tag, save-compatibility note, and bug-report link.

## 8. Compact Output Template

```markdown
### Player-Friendly Game Patch Notes — Summary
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
- `/faber-patch-notes` — *"Help me with player-friendly game patch notes. Ask me the quick questions first."*
- `/faber-patch-notes` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-patch-notes` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
