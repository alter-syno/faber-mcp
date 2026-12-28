---
name: faber-farm-yield
description: Tracks plot-level harvest weights, marketable vs spoiled ratios, input costs, and true break-even selling price per kilogram. Part of Faber Agri (Agriculture).
---

# Harvest Weight, Spoilage & Break-Even Tracker (`faber-farm-yield`)

> **Suite:** Faber Agri · **Category:** Agriculture · **Standards:** FAO soil/irrigation basics, common crop pH/EC ranges, organic IPM (Integrated Pest Management) hierarchy.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Tracks plot-level harvest weights, marketable vs spoiled ratios, input costs, and true break-even selling price per kilogram.

- **Target audience:** Home gardeners, urban balcony growers, smallholders, school gardens, and hydroponic hobbyists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Harvest Weight, Spoilage & Break-Even Tracker:
1. Crop & plot area (m² or ha): ____
2. Input costs (seeds, fertilizer, labor, water, packaging): ____
3. Harvest weights & grade: ____
4. Selling price per kg / bundle: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Crop & plot area (m² or ha) | Required before finalizing | Ask once if missing |
| 2 | Input costs (seeds, fertilizer, labor, water, packaging) | Required before finalizing | Ask once if missing |
| 3 | Harvest weights & grade | Required before finalizing | Ask once if missing |
| 4 | Selling price per kg / bundle | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Marketable Yield %** | (Sold/Usable kg ÷ Total Harvested kg) × 100 | Verify locally when critical |
| **Break-Even Price/kg** | Total Batch Cost ÷ Marketable kg | Verify locally when critical |
| **Yield Density** | Marketable kg ÷ Plot m² (compare beds fairly) | Verify locally when critical |
| **Spoilage Loss %** | (Spoiled/Unsold kg ÷ Total Harvested kg) × 100 | Verify locally when critical |
| **Net Profit / Batch** | Total Revenue − (Inputs + Labor + Transport + Market Fees) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Forgetting to include family/own labor, transport, sacks, and stall fees makes unprofitable crops look profitable.
2. **Avoid:** Pricing based on total harvested weight instead of actual marketable kg after shrinkage.
3. **Avoid:** Ignoring post-harvest cooling/shade loses 15–30% of leafy greens to wilting before sale.
4. **Avoid:** Selling to a single middleman without tracking current wholesale/retail market benchmarks.

## 7. Pre-Answer Action Checklist

- [ ] Weigh every harvest immediately (record gross kg, rejected kg, marketable kg).
- [ ] Record ALL cash + labor + packaging + transport costs per crop cycle.
- [ ] Compute break-even price/kg BEFORE accepting buyer offers.
- [ ] Track spoilage causes (bruising, heat, over-ripening, unsold) to fix the biggest leak.
- [ ] Compare net profit per m² per month across crops before next planting.

## 8. Compact Output Template

```markdown
### Harvest Weight, Spoilage & Break-Even Tracker — Summary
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
- `/faber-farm-yield` — *"Help me with harvest weight, spoilage & break-even tracker. Ask me the quick questions first."*
- `/faber-farm-yield` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-farm-yield` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
