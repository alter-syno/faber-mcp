---
name: faber-steam-page
description: Writes punchy Steam short descriptions, tag priority order, feature bullets, capsule art briefs, and trailer hook beats for wishlist conversion. Part of Faber Games (Game Dev).
---

# Steam Store Page, Tags & Capsule Brief (`faber-steam-page`)

> **Suite:** Faber Games · **Category:** Game Dev · **Standards:** Godot 4 scene/signal composition, Unity GC/draw-call budgets, Steam capsule/tag guidelines, non-leading playtest methodology.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Writes punchy Steam short descriptions, tag priority order, feature bullets, capsule art briefs, and trailer hook beats for wishlist conversion.

- **Target audience:** Indie game developers, game designers, jam teams, Godot/Unity builders, and students making games.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Steam Store Page, Tags & Capsule Brief:
1. Game title & genre: ____
2. Core hook / unique twist: ____
3. Comparable hits (2–3 games): ____
4. Target release window & demo status: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Game title & genre | Required before finalizing | Ask once if missing |
| 2 | Core hook / unique twist | Required before finalizing | Ask once if missing |
| 3 | Comparable hits (2–3 games) | Required before finalizing | Ask once if missing |
| 4 | Target release window & demo status | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Short Description** | ≤300 chars: Verb + Fantasy + Hook (zero fluff lore) | Verify locally when critical |
| **Tag Order** | Top 5 tags MUST be specific sub-genre (not just 'Indie'/'Singleplayer') | Verify locally when critical |
| **Trailer First 5s** | Gameplay immediately — NO 8-second studio logo intro! | Verify locally when critical |
| **Screenshots** | First 4 must show core gameplay, UI clarity, and visual variety | Verify locally when critical |
| **Wishlist Goal** | Launch page early (months ahead) to compound Next Fest momentum | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Starting the Steam trailer with a slow black-screen logo fade loses viewers before second 4.
2. **Avoid:** Filling the first 5 tags with generic labels like 'Indie', 'Casual', 'Adventure', 'Fun'.
3. **Avoid:** Using unreadable tiny text or cluttered screenshots in capsule art (fails at 231×87 px!).
4. **Avoid:** Writing 'about the game' lore dumps instead of clear GIF-supported feature bullets.

## 7. Pre-Answer Action Checklist

- [ ] Draft ≤300-char short description naming exact player actions + hook.
- [ ] Pick top 5 hyper-accurate genre/theme tags matching successful comps.
- [ ] Brief capsule art for readability at tiny thumbnail scale (title + focal silhouette).
- [ ] Storyboard 60–90 s trailer: hook in 0–3 s → core loop → escalation → CTA.
- [ ] Add GIF-backed key features + clear system requirements & demo button when ready.

## 8. Compact Output Template

```markdown
### Steam Store Page, Tags & Capsule Brief — Summary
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
- `/faber-steam-page` — *"Help me with steam store page, tags & capsule brief. Ask me the quick questions first."*
- `/faber-steam-page` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-steam-page` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
