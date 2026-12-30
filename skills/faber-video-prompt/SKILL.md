---
name: faber-video-prompt
description: Crafts shot-by-shot AI video prompts (Veo, Sora, Runway, Kling) with explicit camera movement, subject action, lighting continuity, and audio/ambient cues.
---

# Faber Video Prompt
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Model: [ Veo / Sora / Runway / Kling / General ]
Total length & shot count: [ Single 5–8s shot / 3-shot sequence / 30s storyboard ]
Subject, setting & physical action: ____
Aspect ratio & audio: [ 16:9 / 9:16 ] · [ Ambient SFX / Dialogue / Silent B-roll ]
Visual style / camera look: ____
```

## Shot Card Format (1 Card per Shot)
- **Duration & Aspect:** exact seconds
- **Visual Anchor (for continuity):** repeat exact clothing, object colors, time of day, and light direction across shots so characters don't morph.
- **Single Primary Camera Move:** pick ONE clear move (e.g., *slow dolly-in*, *locked tripod*, *subtle handheld pan left*) — never stack 3 conflicting moves in 5 seconds.
- **Subject Motion:** one crisp physical action with clear start and end state.
- **Lighting & Color:** real source + temp + contrast ratio.
- **Audio / Ambience** (if model supports audio): 2 specific real sounds (no generic music bed).
- **Avoid:** morphing faces/hands, flickering text, rubbery physics, abrupt lens jumps.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
