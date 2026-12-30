---
name: faber-sfx-prompt
description: Designs crisp UI, app, and game sound-effect prompts (texture, envelope, duration, loudness) or generates zero-dependency Web Audio API synth code.
---

# Faber Sfx Prompt
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Sound purpose: [ UI click/hover/toggle / Notification / Success/error chime / Game action / Ambience loop ]
Output mode: [ Runnable Web Audio API JS (no audio file needed) / Prompt for AI SFX generator / Both ]
Material / feel: [ Crisp wood / Soft glass / Warm analog / Subtle air / Mechanical switch ]
Duration & loudness: [ Tiny <120ms / Short 0.2–0.8s / Loopable 10–30s ]
```

## Rules
- **UI sounds must stay subtle:** short (<180ms for clicks), soft attack/release (no harsh clicks or DC pop — always ramp `gain.exponentialRampToValueAtTime`), peak volume restrained.
- **If generating Web Audio JS:** output one tiny, clean, zero-dependency helper (e.g. `playUiSound(type)`) that handles `AudioContext` lazy resume on user gesture and respects a mute toggle.
- **If generating SFX prompt:** specify source material, pitch movement, decay time, dry vs subtle reverb tail, and stereo width.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
