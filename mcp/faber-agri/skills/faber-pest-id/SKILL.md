---
name: faber-pest-id
description: Identifies common garden pests and fungal issues from symptoms and recommends least-toxic Integrated Pest Management (IPM) steps. Part of Faber Agri (Agriculture).
---

# Organic Pest & Disease IPM Diagnosis (`faber-pest-id`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Identifies common garden pests and fungal issues from symptoms and recommends least-toxic Integrated Pest Management (IPM) steps.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Organic Pest & Disease IPM Diagnosis:
1. Crop affected: ____
2. Symptom (holes / curling / white powder / sticky leaves / spots): ____
3. Underside-of-leaf observation: ____
4. Recent weather (humid/dry/rainy): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Crop affected | Required before finalizing | Ask once if missing |
| 2 | Symptom (holes / curling / white powder / sticky leaves / spots) | Required before finalizing | Ask once if missing |
| 3 | Underside-of-leaf observation | Required before finalizing | Ask once if missing |
| 4 | Recent weather (humid/dry/rainy) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Insecticidal Soap** | 1–2% dilution (10–20 mL pure castile soap per 1 L water); spray evenings | Verify locally when critical |
| **Neem Oil Spray** | 0.5–1% emulsified (5–10 mL neem + 2–3 mL mild soap per 1 L); avoid sun | Verify locally when critical |
| **Aphids / Whiteflies** | Strong water jet + yellow sticky traps + ladybugs/hoverflies | Verify locally when critical |
| **Powdery Mildew** | Improve airflow; avoid overhead evening watering | Verify locally when critical |
| **Leaf Inspection** | Always check leaf undersides where eggs & mites hide | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Spraying neem or soap in direct midday sun causes severe leaf burn (phytotoxicity).
2. **Avoid:** Killing beneficial predators (ladybugs, lacewings, spiders) with broad-spectrum sprays causes worse pest rebounds.
3. **Avoid:** Using dish detergent containing degreasers/bleach strips protective leaf wax.
4. **Avoid:** Spraying flowering plants while bees/pollinators are active.

## 7. Pre-Answer Action Checklist

- [ ] Inspect leaf undersides, stems, and soil line before treating.
- [ ] Spot-test any spray on 1–2 leaves and wait 24 hours.
- [ ] Isolate or prune heavily infected leaves first (bag, do NOT compost diseased tissue).
- [ ] Spray strictly at dusk or early morning when pollinators aren't foraging.
- [ ] Re-inspect in 5–7 days to catch newly hatched nymphs.

## 8. Compact Output Template

```markdown
### Organic Pest & Disease IPM Diagnosis — Summary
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
- **Related suite router:** Return to `faber-agri` when the user's request shifts to another task inside Faber Agri.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-pest-id` — *"Help me with organic pest & disease ipm diagnosis. Ask me the quick questions first."*
- `/faber-pest-id` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pest-id` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
