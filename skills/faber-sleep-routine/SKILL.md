---
name: faber-sleep-routine
description: Designs a predictable, low-friction 20–35 minute bedtime wind-down sequence matched to toddlers, school-age kids, or teens. Part of Faber Parent (Parenting).
---

# Calm Kids Bedtime Routine Builder (`faber-sleep-routine`)

> **Suite:** Faber Parent · **Category:** Parenting · **Standards:** AAP screen-time/sleep principles, CDC child-proofing safety basics, age-banded executive-function expectations.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Designs a predictable, low-friction 20–35 minute bedtime wind-down sequence matched to toddlers, school-age kids, or teens.

- **Target audience:** Parents, guardians, older siblings, and caregivers building calm, safe, age-appropriate routines.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Calm Kids Bedtime Routine Builder:
1. Child's age: ____
2. Current bedtime & wake time needed: ____
3. Main struggle (stalling / nightmares / early wake / phone): ____
4. Sibling room sharing?: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Child's age | Required before finalizing | Ask once if missing |
| 2 | Current bedtime & wake time needed | Required before finalizing | Ask once if missing |
| 3 | Main struggle (stalling / nightmares / early wake / phone) | Required before finalizing | Ask once if missing |
| 4 | Sibling room sharing? | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Routine Length** | 20–35 min repeatable sequence every single night | Verify locally when critical |
| **Sleep Needs (Ref)** | Toddlers 11–14 h · 3–5 y: 10–13 h · 6–12 y: 9–12 h · Teens 8–10 h | Verify locally when critical |
| **Screen Cutoff** | No bright/stimulating screens 45–60 min before lights out | Verify locally when critical |
| **Room Cue** | Dim warm light (≤2700K), cool ~19–22 °C, soft white noise if noisy | Verify locally when critical |
| **Choice Trick** | Offer 2 controlled choices ('blue PJs or red?', 'which 2 books?') | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Changing the bedtime sequence every night fuels endless 'one more glass of water' stalling.
2. **Avoid:** Allowing roughhousing, sugary drinks, or exciting video games right before bed.
3. **Avoid:** Sleeping in 2–3 hours late on weekends shifts biological clock (Monday misery).
4. **Avoid:** Long emotional lectures at 10 PM when everyone is overtired.

## 7. Pre-Answer Action Checklist

- [ ] Fix target wake time first, then count backward for realistic lights-out time.
- [ ] Lock a 4-step repeatable order (e.g. Wash/Bath → PJs/Brush → 2 Books → Lights Out).
- [ ] Dim lights and park devices outside the bedroom 45–60 min prior.
- [ ] Build 2 tiny choices into the routine to reduce power struggles.
- [ ] Make a simple picture checklist for younger kids to 'drive' their routine.

## 8. Compact Output Template

```markdown
### Calm Kids Bedtime Routine Builder — Summary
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
- `/faber-sleep-routine` — *"Help me with calm kids bedtime routine builder. Ask me the quick questions first."*
- `/faber-sleep-routine` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-sleep-routine` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
