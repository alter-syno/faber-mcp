---
name: faber-screen-rules
description: Creates a fair, realistic family media plan covering daily limits, device-free zones, parental controls, and co-viewing — without constant yelling. Part of Faber Parent (Parenting).
---

# Family Screen-Time Agreement (`faber-screen-rules`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates a fair, realistic family media plan covering daily limits, device-free zones, parental controls, and co-viewing — without constant yelling.

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Family Screen-Time Agreement:
1. Kids' ages: ____
2. Devices in home (TV / tablet / phone / console): ____
3. Main friction point (bedtime / meals / transitions): ____
4. School device needs: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Kids' ages | Required before finalizing | Ask once if missing |
| 2 | Devices in home (TV / tablet / phone / console) | Required before finalizing | Ask once if missing |
| 3 | Main friction point (bedtime / meals / transitions) | Required before finalizing | Ask once if missing |
| 4 | School device needs | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Under 2 yrs** | Avoid solo screen media (video chat w/ family ok) | Verify locally when critical |
| **Ages 2–5** | Keep recreational screen modest (~≤1 hr/day high quality, co-viewed) | Verify locally when critical |
| **Transition Warning** | 5-min + 1-min heads-up timer before turning off | Verify locally when critical |
| **Bedroom Cutoff** | Devices charge OUTSIDE bedrooms 30–60 min before sleep | Verify locally when critical |
| **When-Then Rule** | Homework + chores + play FIRST → screen time after | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Making strict rules for kids while parents scroll nonstop at the dinner table.
2. **Avoid:** Snatching a tablet mid-round without a 5-min warning guarantees meltdowns.
3. **Avoid:** Relying on willpower alone instead of router/OS downtime schedules.
4. **Avoid:** Using zero parental controls or leaving in-app purchases unlocked.

## 7. Pre-Answer Action Checklist

- [ ] Set shared family norms (mealtimes, charging station outside bedrooms, bedtime cutoff).
- [ ] Use positive 'When → Then' order rather than endless negotiation.
- [ ] Configure OS-level downtime, app limits, and purchase locks.
- [ ] Pick 5-min + 1-min timer cues for smooth transitions.
- [ ] Review agreement calmly once a month as kids grow.

## 8. Compact Output Template

```markdown
### Family Screen-Time Agreement — Summary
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
- `/faber-screen-rules` — *"Help me with family screen-time agreement. Ask me the quick questions first."*
- `/faber-screen-rules` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-screen-rules` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
