---
name: faber-voice-script
description: Formats natural voiceover and TTS scripts (ElevenLabs, OpenAI TTS, Gemini TTS) with breathing pauses, emphasis, pronunciation guides, and exact pacing math.
---

# Faber Voice Script
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Tool / speaker: [ ElevenLabs / OpenAI TTS / Gemini TTS / Human voice actor ]
Purpose & length: [ Explainer / Ad / Course lesson / Documentary / Audiobook / Short ] · ____ sec/min
Voice vibe & accent: [ Warm neutral / Crisp documentary / Calm Filipino-English / Casual peer ]
Raw draft or topic to script: ____
```

## Formatting Rules
- Write **for the ear, not the eye**: contractions, varied sentence length, zero nested parentheticals, spell out tricky acronyms/numbers/brands phonetically (e.g., *API → "A-P-I"*, *₱1,450 → "one thousand four hundred fifty pesos"*).
- Add clean delivery markers: `[pause 0.5s]`, `*stress*`, tone shift notes in brackets — separate from spoken text so TTS doesn't read instructions aloud!
- Compute exact **word count & estimated duration** (~130–145 wpm clear teaching, ~150–165 wpm energetic short).
- Provide **2 voice-settings recommendations** (stability/style or delivery note) tuned to avoid robotic flat reading.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
