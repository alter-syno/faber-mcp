---
name: faber-activity-rain
description: Generates quick, low-mess, zero-screen games, DIY crafts, safe science experiments, and indoor movement ideas from household items. Part of Faber Parent (Parenting).
---

# Zero-Screen Indoor Kids Activities (`faber-activity-rain`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Generates quick, low-mess, zero-screen games, DIY crafts, safe science experiments, and indoor movement ideas from household items.

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Zero-Screen Indoor Kids Activities:
1. Kids' ages: ____
2. Time available (15 / 30 / 60 min): ____
3. Household supplies on hand: ____
4. Energy level (calm / active): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Kids' ages | Required before finalizing | Ask once if missing |
| 2 | Time available (15 / 30 / 60 min) | Required before finalizing | Ask once if missing |
| 3 | Household supplies on hand | Required before finalizing | Ask once if missing |
| 4 | Energy level (calm / active) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Setup Cap** | ≤5 min prep using everyday items (tape, paper, cups, socks) | Verify locally when critical |
| **Mess Rating** | Label every idea: Zero-Mess / Low-Mess / Wet-Mess | Verify locally when critical |
| **Supervision Level** | Independent / Nearby / Hands-On Adult | Verify locally when critical |
| **Active Ideas** | Painter's-tape obstacle course · Floor-is-lava · Sock basketball | Verify locally when critical |
| **Calm Ideas** | Cardboard-box fort · Paper-bridge weight test · Story dice | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Suggesting glitter, slime, or 15-ingredient crafts when parents just want a sane rainy afternoon.
2. **Avoid:** Giving small beads/coins to toddlers in mixed-age sibling play.
3. **Avoid:** Picking activities that take 30 min to prep and keep kids busy for 4 minutes.
4. **Avoid:** Zero cleanup game built into the end.

## 7. Pre-Answer Action Checklist

- [ ] Filter by youngest child's age & choke-safety.
- [ ] Give 3–5 concrete options labeled by Time, Mess Level, and Energy.
- [ ] Use ONLY supplies already in typical homes.
- [ ] Include 1 simple variation for older/younger siblings to play together.
- [ ] End with a 2-minute 'reset song' cleanup challenge.

## 8. Compact Output Template

```markdown
### Zero-Screen Indoor Kids Activities — Summary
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
- `/faber-activity-rain` — *"Help me with zero-screen indoor kids activities. Ask me the quick questions first."*
- `/faber-activity-rain` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-activity-rain` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
