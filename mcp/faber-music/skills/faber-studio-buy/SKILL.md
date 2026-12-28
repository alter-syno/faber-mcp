---
name: faber-studio-buy
description: Recommends balanced home-recording starter setups (mic, interface, headphones, stand, acoustic treatment) matched to voice/instrument and room noise. Part of Faber Music (Music).
---

# Budget Home Studio Gear Buying Guide (`faber-studio-buy`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Recommends balanced home-recording starter setups (mic, interface, headphones, stand, acoustic treatment) matched to voice/instrument and room noise.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Budget Home Studio Gear Buying Guide:
1. Primary use (vocals / guitar / podcast / beatmaking / streaming): ____
2. Room noise level (quiet treated vs fan/traffic noisy): ____
3. Total budget & currency: ____
4. Computer/OS & existing gear: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Primary use (vocals / guitar / podcast / beatmaking / streaming) | Required before finalizing | Ask once if missing |
| 2 | Room noise level (quiet treated vs fan/traffic noisy) | Required before finalizing | Ask once if missing |
| 3 | Total budget & currency | Required before finalizing | Ask once if missing |
| 4 | Computer/OS & existing gear | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Noisy Room Mic** | Dynamic cardioid mic (e.g. SM58/SM57/Q2U/MV7) rejects room echo | Verify locally when critical |
| **Quiet Treated Room** | Large-diaphragm condenser (requires +48V phantom power!) | Verify locally when critical |
| **Headphone Split** | Closed-back for tracking (no bleed!) · Open-back for mixing | Verify locally when critical |
| **Budget Allocation** | ~35% Interface · ~30% Mic · ~20% Headphones · ~15% Stand/Pop/Treat | Verify locally when critical |
| **Acoustic Priority** | Thick broadband panels/bookshelves > thin cheap egg-crate foam | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Buying a sensitive condenser mic in a tiled noisy bedroom captures every fridge hum, fan, and dog bark.
2. **Avoid:** Buying thin 1-inch cheap foam squares expecting soundproofing (they only tame high flutter echo, zero bass/outside noise!).
3. **Avoid:** Recording vocals with open-back headphones leaks loud metronome click straight into the mic.
4. **Avoid:** Buying a fancy XLR mic without budgeting for an audio interface, XLR cable, boom arm, and pop filter.

## 7. Pre-Answer Action Checklist

- [ ] Match mic type (Dynamic vs Condenser) honestly to actual room noise & echo.
- [ ] Verify interface offers clean preamp gain (≥55–60 dB for low-output dynamics), +48V, direct monitoring, and drivers.
- [ ] Choose closed-back headphones for tracking vocals/instruments.
- [ ] Budget essentials: boom arm/stand, pop filter, XLR cable, and simple soft room absorption.
- [ ] Record a 30-second test noise-floor clip before finalizing setup.

## 8. Compact Output Template

```markdown
### Budget Home Studio Gear Buying Guide — Summary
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
- `/faber-studio-buy` — *"Help me with budget home studio gear buying guide. Ask me the quick questions first."*
- `/faber-studio-buy` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-studio-buy` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
