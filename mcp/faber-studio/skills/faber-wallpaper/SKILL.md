---
name: faber-wallpaper
description: Designs cohesive desktop, ultrawide, and phone wallpaper specs with real resolutions, clock/icon safe zones, and non-generic visual prompts.
---

# Faber Wallpaper
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Device & resolution: [ Desktop 16:9 (1920x1080/4K) / Ultrawide 21:9 / Phone 9:19.5 / Tablet ]
Visual mood: [ Calm minimalist / Architecture / Nature macro / Tactile abstract / Dark OLED-friendly ]
Color range (hex or real palette): ____
Safe zone to keep empty: [ Top-center (phone clock) / Left edge (desktop icons) / Center ]
```

## Craft Rules
- Keep **30–50% calm negative space** in the safe zone so icons, widgets, and lock-screen clocks stay legible without drop shadows.
- For **OLED dark wallpapers**, use deep charcoal/true-black `#000000–#121214` pockets rather than muddy mid-grey gradients.
- Avoid noisy high-frequency patterns directly behind app icons or text.
- Provide exact **export dimensions**, **safe-zone sketch (ASCII or %, e.g. top 30% clean)**, **model-ready prompt + negatives**, and a **quick CSS fallback** if they want an instant flat/grain wallpaper right now.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
