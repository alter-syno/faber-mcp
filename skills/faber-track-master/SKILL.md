---
name: faber-track-master
description: Prepares clean, clip-free stems/mixes for mastering AND verifies final release export specs (WAV, sample rate, bit depth, fades, metadata, ISRC). Part of Faber Music (Music).
---

# Pre-Master Headroom & Export Checklist (`faber-track-master`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Prepares clean, clip-free stems/mixes for mastering AND verifies final release export specs (WAV, sample rate, bit depth, fades, metadata, ISRC).

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Pre-Master Headroom & Export Checklist:
1. Stage (sending to mastering vs self-mastering final): ____
2. Sample rate/bit depth of project: ____
3. Distribution platform(s): ____
4. Single vs multi-track EP/album: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Stage (sending to mastering vs self-mastering final) | Required before finalizing | Ask once if missing |
| 2 | Sample rate/bit depth of project | Required before finalizing | Ask once if missing |
| 3 | Distribution platform(s) | Required before finalizing | Ask once if missing |
| 4 | Single vs multi-track EP/album | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Pre-Master Export** | 24-bit / native sample rate WAV · NO limiter · −6 to −3 dBFS peak | Verify locally when critical |
| **Final Streaming WAV** | 16-bit or 24-bit · 44.1 kHz (or 48 kHz) · ≤−1.0 dBTP True Peak | Verify locally when critical |
| **Integrated Loudness** | −14 LUFS typical loud/pop · keep dynamics natural (avoid brickwall) | Verify locally when critical |
| **Silence Trim** | 0.1–0.3 s clean head · smooth fade out tail (zero pops/clicks) | Verify locally when critical |
| **File Naming** | `01_Artist_TrackTitle_Master_v1_44k24b.wav` | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Submitting an MP3 or compressed bounce to a mastering engineer or distributor.
2. **Avoid:** Leaving a heavy limiter slammed on the master bus before sending out for mastering.
3. **Avoid:** Forgetting to check the first 50 ms and final tail for tiny clicks, breaths, or cut reverb tails.
4. **Avoid:** Forgetting to keep Instrumental, Clean, and Acapella bounces when exporting final session.

## 7. Pre-Answer Action Checklist

- [ ] Confirm project has zero clipping on individual buses and master fader.
- [ ] Bypass master limiter/loudness maximizer when delivering pre-master WAV.
- [ ] Double-check clean start/end fades, silence margins, and zero abrupt reverb cutoffs.
- [ ] Export Main + Instrumental + TV/Performance mix (+ Clean if explicit).
- [ ] Save archive project + stems + verified metadata/ISRC codes in 2 backup locations.

## 8. Compact Output Template

```markdown
### Pre-Master Headroom & Export Checklist — Summary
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
- `/faber-track-master` — *"Help me with pre-master headroom & export checklist. Ask me the quick questions first."*
- `/faber-track-master` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-track-master` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
