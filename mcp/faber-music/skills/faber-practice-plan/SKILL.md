---
name: faber-practice-plan
description: Designs structured 20, 45, or 60-minute practice sessions mixing warmup, technique, repertoire chunks, ear/rhythm, and fun play. Part of Faber Music (Music).
---

# Focused Instrument & Vocal Practice Plan (`faber-practice-plan`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Designs structured 20, 45, or 60-minute practice sessions mixing warmup, technique, repertoire chunks, ear/rhythm, and fun play.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Focused Instrument & Vocal Practice Plan:
1. Instrument / voice: ____
2. Daily time (20 / 45 / 60 min): ____
3. Current level & 1–2 specific goals: ____
4. Upcoming gig/exam/recording date?: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Instrument / voice | Required before finalizing | Ask once if missing |
| 2 | Daily time (20 / 45 / 60 min) | Required before finalizing | Ask once if missing |
| 3 | Current level & 1–2 specific goals | Required before finalizing | Ask once if missing |
| 4 | Upcoming gig/exam/recording date? | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **20-min Split** | 3m Warmup · 6m Technique · 8m Repertoire Chunk · 3m Fun/Run | Verify locally when critical |
| **45-min Split** | 5m Warmup · 10m Tech · 15m Hard Bars · 10m Ear/Improv · 5m Play | Verify locally when critical |
| **Tempo Rule** | Master 3 clean reps at 70% BPM → bump +5% BPM | Verify locally when critical |
| **Vocal Safety** | Gentle lip trills/hums FIRST; stop immediately on throat strain/hoarseness | Verify locally when critical |
| **Log Metric** | Track exact piece, bar #, and clean BPM achieved | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Always starting songs from bar 1 and stopping whenever you hit the hard bridge.
2. **Avoid:** Practicing sloppy fast reps trains mistakes straight into muscle memory.
3. **Avoid:** Pushing vocal range while fatigued, dehydrated, or sick risks vocal fold nodules.
4. **Avoid:** Skipping a metronome hides subtle rushing/dragging on fills.

## 7. Pre-Answer Action Checklist

- [ ] Pick 1–2 concrete measurable targets (e.g. 'bars 17–24 clean at 96 BPM').
- [ ] Start with low-tension physical/vocal warmup.
- [ ] Isolate the hardest 2–4 bars SLOWLY with metronome (3 clean reps in a row).
- [ ] Reserve final 10–15% for expressive musical play-through (no stopping).
- [ ] Jot next session's starting BPM & bar # in 1 line.

## 8. Compact Output Template

```markdown
### Focused Instrument & Vocal Practice Plan — Summary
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
- **Related suite router:** Return to `faber-music` when the user's request shifts to another task inside Faber Music.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-practice-plan` — *"Help me with focused instrument & vocal practice plan. Ask me the quick questions first."*
- `/faber-practice-plan` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-practice-plan` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
