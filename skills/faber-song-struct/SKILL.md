---
name: faber-song-struct
description: Maps compelling song sections (Intro/Verse/Pre/Chorus/Bridge/Outro), bar counts, instrumentation drops, and contrast so tracks stay engaging. Part of Faber Music (Music).
---

# Song Arrangement & Energy Map (`faber-song-struct`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Maps compelling song sections (Intro/Verse/Pre/Chorus/Bridge/Outro), bar counts, instrumentation drops, and contrast so tracks stay engaging.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Song Arrangement & Energy Map:
1. Genre & BPM: ____
2. Target length (2:30–4:30): ____
3. Instruments/track layers available: ____
4. Current draft (demo / chord loop): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Genre & BPM | Required before finalizing | Ask once if missing |
| 2 | Target length (2:30–4:30) | Required before finalizing | Ask once if missing |
| 3 | Instruments/track layers available | Required before finalizing | Ask once if missing |
| 4 | Current draft (demo / chord loop) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Pop Reference** | Intro(4–8) · V1(8–16) · Pre(4–8) · Ch(8) · V2(8) · Ch(8) · Bridge(8) · Final Ch(16) | Verify locally when critical |
| **Hook Arrival** | Streaming listeners often decide within first 15–30 seconds | Verify locally when critical |
| **Subtract Rule** | Drop drums/bass for 1 bar before Chorus for HUGE impact lift | Verify locally when critical |
| **Energy Scale** | Plot 1–10 intensity across sections (avoid flat 7–7–7–7) | Verify locally when critical |
| **V2 Contrast** | Keep Verse 2 moving (add harmony, groove shift, or ear-candy) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Copy-pasting an identical 4-bar beat with zero drops, fills, or arrangement shifts for 3 minutes.
2. **Avoid:** Introducing 30-second meandering intros before the vocal/hook enters (streaming skips!).
3. **Avoid:** Keeping every instrument playing at max volume nonstop kills Chorus impact.
4. **Avoid:** Writing a Bridge that sounds exactly like Verse 3 with identical melody & chords.

## 7. Pre-Answer Action Checklist

- [ ] Plot bar counts & 1–10 energy curve from Intro to Outro.
- [ ] Verify hook/vocal hits promptly and Chorus feels distinctly wider/bigger than Verse.
- [ ] Plan 1–2 intentional subtractions (mute drums/instruments) before big drops.
- [ ] Differentiate Verse 2 and Final Chorus subtly so listeners stay locked in.
- [ ] Check transitions with a simple drum fill, riser, or breath pause.

## 8. Compact Output Template

```markdown
### Song Arrangement & Energy Map — Summary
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
- `/faber-song-struct` — *"Help me with song arrangement & energy map. Ask me the quick questions first."*
- `/faber-song-struct` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-song-struct` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
