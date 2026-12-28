---
name: faber-tile-calc
description: Computes exact tile box counts, waste margin by layout pattern, thinset adhesive bags, grout kg, spacers, and waterproofing needs. Part of Faber Realty (Property).
---

# Tile Area, Waste Factor & Adhesive Calc (`faber-tile-calc`)

> **Suite:** Faber Realty · **Category:** Property · **Standards:** Standard waste factors (10–15% tile, 10% paint), cap-rate & cash-on-cash math, NEC/building-permit basics, fair screening standards.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Computes exact tile box counts, waste margin by layout pattern, thinset adhesive bags, grout kg, spacers, and waterproofing needs.

- **Target audience:** Homebuyers, renters, landlords, renovators, and interior planners.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Tile Area, Waste Factor & Adhesive Calc:
1. Room/wall dimensions (m or ft): ____
2. Tile size (e.g. 60×60 cm): ____
3. Layout (straight / staggered / diagonal / herringbone): ____
4. Box coverage (m²/box) & grout joint mm: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Room/wall dimensions (m or ft) | Required before finalizing | Ask once if missing |
| 2 | Tile size (e.g. 60×60 cm) | Required before finalizing | Ask once if missing |
| 3 | Layout (straight / staggered / diagonal / herringbone) | Required before finalizing | Ask once if missing |
| 4 | Box coverage (m²/box) & grout joint mm | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Straight Layout** | Net Area × 1.10 (+10% cuts/spares) | Verify locally when critical |
| **Diagonal / Herringbone** | Net Area × 1.15–1.20 (+15–20%) | Verify locally when critical |
| **Boxes Needed** | ceil(Total Area w/ Waste ÷ Coverage per Box) | Verify locally when critical |
| **Wet-Area Prep** | Liquid waterproofing membrane mandatory behind shower/bath tile | Verify locally when critical |
| **Spare Reserve** | Keep 1–2 extra tiles from the SAME dye lot for future repairs | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Ordering exact net area leaves you short mid-install — later dye lots won't match color/shade.
2. **Avoid:** Installing ceramic/porcelain directly over unpainted wood or un-waterproofed shower drywall causes leaks/mold.
3. **Avoid:** Skipping back-buttering on large-format tiles (≥60×60 cm) creates hollow voids that crack underfoot.
4. **Avoid:** Forgetting slope-to-drain (1–2% = 1–2 cm per meter) on shower floors causes standing puddles.

## 7. Pre-Answer Action Checklist

- [ ] Confirm exact tile size, m² per box, and matching dye/caliber batch numbers.
- [ ] Apply layout-specific waste factor and round UP to full boxes.
- [ ] Check thinset trowel notch size & adhesive coverage from manufacturer bag.
- [ ] Confirm waterproofing membrane + drain slope check (24 h flood test) in wet areas.
- [ ] Store 1–2 spare boxed tiles labeled with dye lot after installation.

## 8. Compact Output Template

```markdown
### Tile Area, Waste Factor & Adhesive Calc — Summary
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
- **Related suite router:** Return to `faber-realty` when the user's request shifts to another task inside Faber Realty.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-tile-calc` — *"Help me with tile area, waste factor & adhesive calc. Ask me the quick questions first."*
- `/faber-tile-calc` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-tile-calc` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
