---
name: faber-mix-check
description: Audits rough/final mixes for vocal clarity, low-end mud, EQ masking, stereo width, mono compatibility, harsh sibilance, and streaming loudness. Part of Faber Music (Music).
---

# Mix Balance, EQ Masking & Loudness Check (`faber-mix-check`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Audits rough/final mixes for vocal clarity, low-end mud, EQ masking, stereo width, mono compatibility, harsh sibilance, and streaming loudness.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Mix Balance, EQ Masking & Loudness Check:
1. Genre & reference track(s): ____
2. DAW & monitoring (headphones/monitors/room): ____
3. Current problem (muddy / harsh / quiet / buried vocal): ____
4. Target platform: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Genre & reference track(s) | Required before finalizing | Ask once if missing |
| 2 | DAW & monitoring (headphones/monitors/room) | Required before finalizing | Ask once if missing |
| 3 | Current problem (muddy / harsh / quiet / buried vocal) | Required before finalizing | Ask once if missing |
| 4 | Target platform | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Mud Zone** | 200–400 Hz buildup (gentle surgical cut on non-bass instruments) | Verify locally when critical |
| **Vocal Presence** | 2–5 kHz clarity · 6–9 kHz de-ess sharp 'S/T' sibilance | Verify locally when critical |
| **Sub / Low End** | High-pass non-bass tracks gently around 80–120 Hz (by ear!) | Verify locally when critical |
| **Mono Check** | Flip master to MONO — vocals/kick/bass shouldn't vanish | Verify locally when critical |
| **Mix Peak Headroom** | −6 to −3 dBFS peak (true peak safe) before mastering | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Mixing solely soloed tracks sounds huge alone and muddy as soup all together.
2. **Avoid:** Boosting 10 tracks by +6 dB instead of cutting the 1 masking frequency.
3. **Avoid:** Mastering straight onto clipping red meters leaves distortion after MP3/AAC transcoding.
4. **Avoid:** Mixing for 3 hours straight at loud volume causes ear fatigue (mix quietly ~70–75 dB SPL!).

## 7. Pre-Answer Action Checklist

- [ ] Level-match a commercial reference track and check balance at low volume.
- [ ] Check vocal intelligibility & kick/bass phase alignment first.
- [ ] Check full mix in MONO for disappearing elements or weird phase hollowness.
- [ ] Scan 200–400 Hz mud, 2–4 kHz harshness, and 6–9 kHz sibilance.
- [ ] Verify mix translates across studio monitors, consumer earbuds, and phone speaker.

## 8. Compact Output Template

```markdown
### Mix Balance, EQ Masking & Loudness Check — Summary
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
- `/faber-mix-check` — *"Help me with mix balance, eq masking & loudness check. Ask me the quick questions first."*
- `/faber-mix-check` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-mix-check` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
