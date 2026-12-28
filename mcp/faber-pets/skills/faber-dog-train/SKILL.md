---
name: faber-dog-train
description: Creates short, reward-based training progressions for potty, crate, loose-leash walking, recall, sit/stay, and impulse control. Part of Faber Pets (Pets).
---

# Positive Dog Training & Behavior Plans (`faber-dog-train`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates short, reward-based training progressions for potty, crate, loose-leash walking, recall, sit/stay, and impulse control.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Positive Dog Training & Behavior Plans:
1. Dog age & breed traits: ____
2. Goal behavior / issue: ____
3. Reward motivator (treats / toy / praise): ____
4. Daily practice time: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Dog age & breed traits | Required before finalizing | Ask once if missing |
| 2 | Goal behavior / issue | Required before finalizing | Ask once if missing |
| 3 | Reward motivator (treats / toy / praise) | Required before finalizing | Ask once if missing |
| 4 | Daily practice time | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Session Length** | 3–5 min focused reps, 2–3× daily (prevents frustration) | Verify locally when critical |
| **Reward Timing** | Mark ('Yes!'/click) within 1 second of exact behavior | Verify locally when critical |
| **Potty Rule (Puppy)** | Roughly 1 hr per month of age + 1 max (plus after sleep/play/eat) | Verify locally when critical |
| **Treat Size** | Pea-sized soft low-calorie bites for fast repetitions | Verify locally when critical |
| **Progression Rule** | Increase ONLY one 'D' at a time: Distance, Duration, or Distraction | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Punishing potty accidents found later teaches the dog to hide when eliminating, not to go outside.
2. **Avoid:** Repeating a cue 5 times ('sit, sit, sit, SIT!') teaches the dog the cue doesn't matter.
3. **Avoid:** Using the recall word to end fun or give baths poisons the cue.
4. **Avoid:** Practicing brand-new cues directly in a busy park before mastering them indoors.

## 7. Pre-Answer Action Checklist

- [ ] Set up management first (baby gates, leash, crate) to prevent rehearsing bad habits.
- [ ] Pick one clear marker word ('Yes!') or clicker and charge it first.
- [ ] Train in 3–5 min blocks starting in a quiet low-distraction room.
- [ ] Reward immediately, then gradually build duration → distance → distraction.
- [ ] End every session on an easy win and log daily progress.

## 8. Compact Output Template

```markdown
### Positive Dog Training & Behavior Plans — Summary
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
- **Related suite router:** Return to `faber-pets` when the user's request shifts to another task inside Faber Pets.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-dog-train` — *"Help me with positive dog training & behavior plans. Ask me the quick questions first."*
- `/faber-dog-train` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-dog-train` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
