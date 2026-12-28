---
name: faber-cat-enrich
description: Solves litter-box avoidance, scratching furniture, nighttime zoomies, and boredom with feline-friendly home setups. Part of Faber Pets (Pets).
---

# Cat Litter-Box Fixes & Indoor Enrichment (`faber-cat-enrich`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Solves litter-box avoidance, scratching furniture, nighttime zoomies, and boredom with feline-friendly home setups.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Cat Litter-Box Fixes & Indoor Enrichment:
1. Cat age & indoor/outdoor status: ____
2. Number of cats in home: ____
3. Issue (outside box / scratching / energy / stress): ____
4. Home layout: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Cat age & indoor/outdoor status | Required before finalizing | Ask once if missing |
| 2 | Number of cats in home | Required before finalizing | Ask once if missing |
| 3 | Issue (outside box / scratching / energy / stress) | Required before finalizing | Ask once if missing |
| 4 | Home layout | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Litter Box Count** | Number of cats + 1 (spread across different rooms/floors) | Verify locally when critical |
| **Box Size** | Length ≥ 1.5× cat's body length (nose to base of tail) | Verify locally when critical |
| **Scoop Cadence** | At least 1× daily (2× for multi-cat); full scrub every 2–4 weeks | Verify locally when critical |
| **Play Formula** | Hunt → Catch → Kill → Eat → Groom (10–15 min wand play before meals) | Verify locally when critical |
| **Vertical Space** | Cat tree/perch near window reduces territorial stress | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Assuming outside-the-box peeing is 'spite' — always rule out UTI, crystals, or arthritis pain at the vet FIRST.
2. **Avoid:** Using heavily perfumed/covered litter boxes traps odors cats hate (their nose is far stronger than ours).
3. **Avoid:** Placing food/water bowls right next to the litter box triggers avoidance.
4. **Avoid:** Using hands/feet as toys trains cats to bite and scratch skin permanently.

## 7. Pre-Answer Action Checklist

- [ ] Rule out medical causes with a vet for ANY sudden litter-box change.
- [ ] Provide N+1 large, open, unscented litter boxes away from noisy appliances.
- [ ] Place sturdy tall scratching posts directly beside targeted sofa corners.
- [ ] Schedule 2 short interactive wand-toy sessions daily, ending with a meal/treat.
- [ ] Rotate 3–4 safe toys weekly to keep curiosity high.

## 8. Compact Output Template

```markdown
### Cat Litter-Box Fixes & Indoor Enrichment — Summary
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
- **Related suite router:** Return to `faber-pets` when the user's request shifts to another task inside Faber Pets.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-cat-enrich` — *"Help me with cat litter-box fixes & indoor enrichment. Ask me the quick questions first."*
- `/faber-cat-enrich` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-cat-enrich` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
