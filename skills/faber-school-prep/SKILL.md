---
name: faber-school-prep
description: Builds a smooth supply checklist, allergy-safe lunchbox rotation, uniform prep, and calm timed morning routine so school days aren't chaotic. Part of Faber Parent (Parenting).
---

# Back-to-School & Morning Routine Prep (`faber-school-prep`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a smooth supply checklist, allergy-safe lunchbox rotation, uniform prep, and calm timed morning routine so school days aren't chaotic.

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Back-to-School & Morning Routine Prep:
1. Grade level / age: ____
2. School start time & commute: ____
3. Lunch policy (baon/packed vs cafeteria): ____
4. Any allergies or uniform rules: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Grade level / age | Required before finalizing | Ask once if missing |
| 2 | School start time & commute | Required before finalizing | Ask once if missing |
| 3 | Lunch policy (baon/packed vs cafeteria) | Required before finalizing | Ask once if missing |
| 4 | Any allergies or uniform rules | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Night-Before Pack** | Bag zipped by door · uniform laid out · shoes paired · forms signed | Verify locally when critical |
| **Morning Buffer** | Build +10 min cushion before actual out-the-door time | Verify locally when critical |
| **Balanced Lunchbox** | 1 Protein + 1 Carb/Whole Grain + 1 Fruit/Veg + Water (ice pack!) | Verify locally when critical |
| **Supply Audit** | Check desk/drawers FIRST before buying duplicate stationery | Verify locally when critical |
| **Food Temp Safety** | Use insulated flask/ice pack for perishable school lunches | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Leaving homework checks, permission slips, and missing socks until 6:50 AM.
2. **Avoid:** Buying trendy bulky backpacks heavier than 10–15% of child's body weight when loaded.
3. **Avoid:** Packing dairy/mayo/meat sandwiches at room temp for 5 hours with zero ice pack.
4. **Avoid:** Assuming the school supply list requires brand-new items every year.

## 7. Pre-Answer Action Checklist

- [ ] Audit existing supplies & uniforms before shopping.
- [ ] Label jackets, lunchboxes, water bottles, and PE gear with name + section.
- [ ] Create a simple 5-day easy lunchbox rotation (with cold/hot temp safety).
- [ ] Build a backward-timed morning chart from actual departure time.
- [ ] Do a quick 5-min 'launch pad' reset every night after dinner.

## 8. Compact Output Template

```markdown
### Back-to-School & Morning Routine Prep — Summary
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
- **Related suite router:** Return to `faber-parent` when the user's request shifts to another task inside Faber Parent.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-school-prep` — *"Help me with back-to-school & morning routine prep. Ask me the quick questions first."*
- `/faber-school-prep` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-school-prep` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
