---
name: faber-quote-check
description: Reviews repair quotes line by line to separate urgent safety items, fair labor/parts markups, duplicates, and optional upsells. Part of Faber Auto (Automotive).
---

# Mechanic Repair Quote Sanity Check (`faber-quote-check`)

> **Suite:** Faber Auto · **Category:** Automotive · **Standards:** SAE J2012 OBD-II codes, OEM severe-service intervals, tire DOT date coding, safety-first jack-stand procedures.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Reviews repair quotes line by line to separate urgent safety items, fair labor/parts markups, duplicates, and optional upsells.

- **Target audience:** Car/motorcycle owners, first-time buyers, commuters, and DIY drivers verifying maintenance and repair quotes.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Mechanic Repair Quote Sanity Check:
1. Vehicle year/make/model: ____
2. Itemized quote (parts + labor hours + price): ____
3. Original complaint/symptom: ____
4. Shop type (dealer / independent): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Vehicle year/make/model | Required before finalizing | Ask once if missing |
| 2 | Itemized quote (parts + labor hours + price) | Required before finalizing | Ask once if missing |
| 3 | Original complaint/symptom | Required before finalizing | Ask once if missing |
| 4 | Shop type (dealer / independent) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Labor Transparency** | Compare quoted hours against standard book-time range | Verify locally when critical |
| **Parts Markup** | Independent shops typically mark up parts 20–50% above retail | Verify locally when critical |
| **Overlap Check** | Bundled jobs (e.g. timing belt + water pump) should NOT double-charge labor | Verify locally when critical |
| **Priority Buckets** | Safety Now · Prevent Failure Soon · Maintenance · Optional Upsell | Verify locally when critical |
| **Old Parts** | Request to see replaced parts (fair standard practice) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Approving vague 'misc shop supplies' or 'fuel system flush' add-ons not requested or needed.
2. **Avoid:** Paying double labor for overlapping teardown (e.g. struts + strut mounts charged separately).
3. **Avoid:** Accepting a verbal lump-sum quote with zero written warranty or part brand.
4. **Avoid:** Getting pressured into immediate costly repairs without a written photo/test-data explanation.

## 7. Pre-Answer Action Checklist

- [ ] Categorize every line item: Urgent Safety / Necessary / Deferred / Upsell.
- [ ] Ask for exact part brand (OEM vs reputable aftermarket) and warranty length.
- [ ] Get a second independent quote for any repair above a comfortable threshold.
- [ ] Check for duplicate labor charges on shared-access components.
- [ ] Confirm total written out-the-door price including tax before approving work.

## 8. Compact Output Template

```markdown
### Mechanic Repair Quote Sanity Check — Summary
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
- **Related suite router:** Return to `faber-auto` when the user's request shifts to another task inside Faber Auto.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-quote-check` — *"Help me with mechanic repair quote sanity check. Ask me the quick questions first."*
- `/faber-quote-check` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-quote-check` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
