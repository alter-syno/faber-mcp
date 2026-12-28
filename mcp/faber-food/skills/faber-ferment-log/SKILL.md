---
name: faber-ferment-log
description: Computes safe brine/salt percentages, starter feeding ratios, ambient temp timing, and safety cues for pickles, kimchi, and sourdough. Part of Faber Food (Food & Kitchen).
---

# Safe Lacto-Fermentation & Sourdough Log (`faber-ferment-log`)

> **Suite:** Faber Food · **Category:** Food & Kitchen · **Standards:** USDA safe minimum internal temperatures, danger zone 4–60 °C (40–140 °F), baker's percentages, standard food-cost % formulas.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Computes safe brine/salt percentages, starter feeding ratios, ambient temp timing, and safety cues for pickles, kimchi, and sourdough.

- **Target audience:** Home cooks, bakers, meal preppers, karinderya/café owners, home bakers selling orders, and event hosts.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Safe Lacto-Fermentation & Sourdough Log:
1. Ferment type (pickles / kimchi / kraut / sourdough): ____
2. Ingredient weight (g): ____
3. Ambient kitchen temp (°C): ____
4. Target sourness / days: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Ferment type (pickles / kimchi / kraut / sourdough) | Required before finalizing | Ask once if missing |
| 2 | Ingredient weight (g) | Required before finalizing | Ask once if missing |
| 3 | Ambient kitchen temp (°C) | Required before finalizing | Ask once if missing |
| 4 | Target sourness / days | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Dry-Salted (Kraut)** | 2.0–2.5% salt by total vegetable weight | Verify locally when critical |
| **Brine Ferment (Pickles)** | 2.5–3.5% salt by total (veg + water) weight (non-iodized!) | Verify locally when critical |
| **Safe Acidity Target** | pH < 4.6 inhibits *C. botulinum* growth | Verify locally when critical |
| **Ideal Temp** | 18–22 °C (warmer = faster & softer; cooler = crisp & slower) | Verify locally when critical |
| **Sourdough Ratio** | 1:1:1 (~4–5 h @ 25 °C) · 1:2:2 (~6–8 h) · 1:5:5 (overnight) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Using iodized table salt or anti-caking salt inhibits lactobacteria and clouds brines (use sea/kosher/pickling salt).
2. **Avoid:** Measuring brine % against water alone instead of water + vegetable weight under-salts the batch.
3. **Avoid:** Skimming fuzzy mold off the top and eating underneath — invisible mycotoxins spread through liquid.
4. **Avoid:** Sealing active glass jars tightly without burping/airlock causes exploding jars.

## 7. Pre-Answer Action Checklist

- [ ] Weigh veg + water in grams and calculate exact non-iodized salt %.
- [ ] Keep EVERYTHING fully submerged below the brine line using a clean weight.
- [ ] Use an airlock lid or burp daily during active bubbling days 1–5.
- [ ] Label jar with contents, salt %, start date, and ambient temp.
- [ ] Check smell (pleasantly tangy/sour = good; rotten/fuzzy mold = discard).

## 8. Compact Output Template

```markdown
### Safe Lacto-Fermentation & Sourdough Log — Summary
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
- **Related suite router:** Return to `faber-food` when the user's request shifts to another task inside Faber Food.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-ferment-log` — *"Help me with safe lacto-fermentation & sourdough log. Ask me the quick questions first."*
- `/faber-ferment-log` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-ferment-log` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
