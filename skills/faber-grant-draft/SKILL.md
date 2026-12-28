---
name: faber-grant-draft
description: Structures clear, funder-aligned grant proposals with problem statement, verified data, SMART objectives, logic model, and budget narrative. Part of Faber Nonprofit (Community).
---

# Grant Proposal & Logic Model Draft (`faber-grant-draft`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Structures clear, funder-aligned grant proposals with problem statement, verified data, SMART objectives, logic model, and budget narrative.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Grant Proposal & Logic Model Draft:
1. Funder guidelines / RFP word limits: ____
2. Project summary & beneficiaries: ____
3. Real baseline data / community stats: ____
4. Requested amount & timeline: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Funder guidelines / RFP word limits | Required before finalizing | Ask once if missing |
| 2 | Project summary & beneficiaries | Required before finalizing | Ask once if missing |
| 3 | Real baseline data / community stats | Required before finalizing | Ask once if missing |
| 4 | Requested amount & timeline | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Core Sections** | Summary · Need (sourced) · Goals/SMART · Activities · M&E · Budget Narrative | Verify locally when critical |
| **SMART Goal** | Specific · Measurable · Achievable · Relevant · Time-bound | Verify locally when critical |
| **Logic Model** | Inputs → Activities → Outputs (count) → Outcomes (real change) | Verify locally when critical |
| **Budget Tie-In** | Every budget line maps directly to a stated project activity | Verify locally when critical |
| **Overhead Transparency** | State direct program vs admin/indirect % honestly | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Confusing outputs ('held 3 workshops') with outcomes ('80% participants passed safety check').
2. **Avoid:** Fabricating or padding need statistics without citing official local/agency sources.
3. **Avoid:** Submitting a generic copy-paste pitch that ignores the funder's exact priority area & page cap.
4. **Avoid:** Budget table totals that don't match the narrative text!

## 7. Pre-Answer Action Checklist

- [ ] Map every RFP requirement & word limit into a compliance checklist first.
- [ ] Cite verified sources for every problem-statement stat (mark missing ones `[VERIFY]`).
- [ ] Write 2–3 SMART objectives with concrete measurement methods.
- [ ] Tie every single budget line item to an activity + unit-cost justification.
- [ ] Proofread totals, eligibility docs, and submission deadline buffer (submit 24–48 h early).

## 8. Compact Output Template

```markdown
### Grant Proposal & Logic Model Draft — Summary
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
- **Related suite router:** Return to `faber-nonprofit` when the user's request shifts to another task inside Faber Nonprofit.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-grant-draft` — *"Help me with grant proposal & logic model draft. Ask me the quick questions first."*
- `/faber-grant-draft` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-grant-draft` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
