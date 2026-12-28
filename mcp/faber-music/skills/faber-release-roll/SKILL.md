---
name: faber-release-roll
description: Builds a realistic independent release timeline covering distributor upload, editorial playlist pitching, ISRC/splits, assets, and post-release promo. Part of Faber Music (Music).
---

# 6-Week Music Single / EP Release Plan (`faber-release-roll`)

> **Suite:** Faber Music · **Category:** Music · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds a realistic independent release timeline covering distributor upload, editorial playlist pitching, ISRC/splits, assets, and post-release promo.

- **Target audience:** Musicians, vocalists, bedroom producers, songwriters, worship/band leaders, and independent artists.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for 6-Week Music Single / EP Release Plan:
1. Release type (single / EP / album): ____
2. Target release date: ____
3. Distributor (DistroKid/TuneCore/CD Baby/etc.): ____
4. Genre & budget/team: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Release type (single / EP / album) | Required before finalizing | Ask once if missing |
| 2 | Target release date | Required before finalizing | Ask once if missing |
| 3 | Distributor (DistroKid/TuneCore/CD Baby/etc.) | Required before finalizing | Ask once if missing |
| 4 | Genre & budget/team | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **T−6 to T−4 Weeks** | Master final · Cover art (3000×3000 px JPG/PNG) · Split sheets | Verify locally when critical |
| **T−4 to T−3 Weeks** | Upload to distributor · verify exact credits, lyrics & ISRC | Verify locally when critical |
| **T−3 to T−1 Weeks** | Submit Spotify/Apple pitch · pre-save link · cut 3–5 vertical clips | Verify locally when critical |
| **Release Day (T0)** | Verify live links · share story/clip · update bio & Canvas | Verify locally when critical |
| **T+1 to T+3 Weeks** | Keep posting acoustic/BTS/lyric clips (don't stop on day 2!) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Uploading the song 3 days before release date misses ALL editorial playlist pitching windows.
2. **Avoid:** Using low-res blurry cover art or copyrighted text/logos causes distributor rejection.
3. **Avoid:** Releasing without written collaborator split sheets leads to ugly royalty disputes later.
4. **Avoid:** Posting once on release Friday and going completely silent Saturday.

## 7. Pre-Answer Action Checklist

- [ ] Finalize written split sheets (composition % + master %) with every collaborator.
- [ ] Verify cover art specs: square 3000×3000 px, RGB, zero URLs/store logos/parental mismatch.
- [ ] Upload 3–4 weeks early, set explicit flag accurately, and submit editorial pitch.
- [ ] Prep 15–30 s hook clips, lyrics (Musixmatch/Genius), and short press bio.
- [ ] Check release live across major platforms on T0 and celebrate/engage fans for 2–3 weeks.

## 8. Compact Output Template

```markdown
### 6-Week Music Single / EP Release Plan — Summary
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
- `/faber-release-roll` — *"Help me with 6-week music single / ep release plan. Ask me the quick questions first."*
- `/faber-release-roll` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-release-roll` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
