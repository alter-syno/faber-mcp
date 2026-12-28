---
name: faber-gig-prep
description: Creates a venue-ready one-page stage plot, input list, monitor needs, and energy-paced setlist for solo artists, worship teams, or full bands. Part of Faber Music (Music).
---

# Setlist, Stage Plot & Soundcheck Sheet (`faber-gig-prep`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Creates a venue-ready one-page stage plot, input list, monitor needs, and energy-paced setlist for solo artists, worship teams, or full bands.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Setlist, Stage Plot & Soundcheck Sheet:
1. Band/lineup & instruments: ____
2. Set length (min) & song list: ____
3. Own gear vs venue backline: ____
4. Indoor/outdoor & monitoring type (IEM/wedge): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Band/lineup & instruments | Required before finalizing | Ask once if missing |
| 2 | Set length (min) & song list | Required before finalizing | Ask once if missing |
| 3 | Own gear vs venue backline | Required before finalizing | Ask once if missing |
| 4 | Indoor/outdoor & monitoring type (IEM/wedge) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Input List Fields** | Ch # · Instrument/Vox · Mic/DI Needed · Stand · +48V? · Notes | Verify locally when critical |
| **Set Pacing** | Opener (hook) → Build → Breather/Talk → Peak → Memorable Closer | Verify locally when critical |
| **Backup Kit** | Extra strings, picks, patch/XLR cables, batteries, gaffer tape, tuner | Verify locally when critical |
| **Soundcheck Rule** | Check drums → bass → instruments → vocals → quick 30s song chorus | Verify locally when critical |
| **Changeover Cap** | Keep transitions tight (≤60–90 s banter while tuning silently) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Showing up to a venue with 5 unannounced extra vocal mics and expecting the engineer to conjure cables.
2. **Avoid:** Playing 3 slow ballads back-to-back in a loud bar loses the room fast.
3. **Avoid:** Forgetting spare guitar strings, 9V batteries, or XLR/TRS adapters.
4. **Avoid:** Playing loud stage amps directly toward the audience mic kills vocal clarity.

## 7. Pre-Answer Action Checklist

- [ ] Draw simple left-to-right stage plot (Audience at bottom!) with power + monitor spots.
- [ ] Send complete input list + contact phone # to venue engineer 5–7 days prior.
- [ ] Sequence setlist by energy, key continuity, and guitar-tuning/capo swaps.
- [ ] Label ALL personal cables, adapters, pedals, and bags with name/color tape.
- [ ] Pack printed backup setlist + emergency repair kit (strings, tape, batteries, ear protection!).

## 8. Compact Output Template

```markdown
### Setlist, Stage Plot & Soundcheck Sheet — Summary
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
- `/faber-gig-prep` — *"Help me with setlist, stage plot & soundcheck sheet. Ask me the quick questions first."*
- `/faber-gig-prep` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-gig-prep` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
