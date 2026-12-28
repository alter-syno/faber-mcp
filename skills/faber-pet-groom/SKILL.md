---
name: faber-pet-groom
description: Sets a safe, breed-appropriate grooming cadence covering brushing, bathing, nail trims, ear checks, and daily dental care. Part of Faber Pets (Pets).
---

# Coat, Nail, Ear & Dental Care Guide (`faber-pet-groom`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Sets a safe, breed-appropriate grooming cadence covering brushing, bathing, nail trims, ear checks, and daily dental care.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Coat, Nail, Ear & Dental Care Guide:
1. Species & breed/coat type (short / double / curly / long): ____
2. Age & skin sensitivities: ____
3. Current issues (mats / tear stains / long nails): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Species & breed/coat type (short / double / curly / long) | Required before finalizing | Ask once if missing |
| 2 | Age & skin sensitivities | Required before finalizing | Ask once if missing |
| 3 | Current issues (mats / tear stains / long nails) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Nail Trim** | Every 2–4 weeks (nails shouldn't click continuously on hard floors) | Verify locally when critical |
| **Dental Brushing** | Daily ideal (minimum 3×/week) with PET enzymatic toothpaste ONLY | Verify locally when critical |
| **Brushing (Long/Curly)** | Every 1–2 days down to skin (slicker + metal comb check) | Verify locally when critical |
| **Bathing** | Most dogs every 3–6 weeks (over-bathing dries skin barrier) | Verify locally when critical |
| **Ear Check** | Weekly inspect for redness, dark debris, foul odor, or head shaking | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Using human toothpaste (contains fluoride and often xylitol — toxic to dogs/cats).
2. **Avoid:** Shaving double-coated breeds (Husky, Golden, Pom, Corgi) ruins temperature regulation and risks patchy regrowth.
3. **Avoid:** Bathing a matted dog tightens mats down to the skin like felt — brush/detangle BEFORE water.
4. **Avoid:** Inserting cotton swabs down the ear canal pushes debris deeper and risks eardrum injury.

## 7. Pre-Answer Action Checklist

- [ ] Choose correct brush for coat type + metal comb for 'pin check' near skin.
- [ ] Keep styptic powder ready during nail trims; clip tiny slivers avoiding the pink quick.
- [ ] Use lukewarm water and pet-specific pH-balanced shampoo; rinse thoroughly.
- [ ] Dry ears and skin folds well after bathing/swimming.
- [ ] Pair grooming tools with high-value treats in tiny calm sessions.

## 8. Compact Output Template

```markdown
### Coat, Nail, Ear & Dental Care Guide — Summary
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
- `/faber-pet-groom` — *"Help me with coat, nail, ear & dental care guide. Ask me the quick questions first."*
- `/faber-pet-groom` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-groom` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
