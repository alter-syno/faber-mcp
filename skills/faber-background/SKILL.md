---
name: faber-background
description: Generates clean, ready-to-use CSS, SVG, and canvas backgrounds (subtle grids, paper grain, mesh light, waves) with zero external APIs and dark/light theme support.
---

# Faber Background
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Where is it used?: [ Hero section / Full page / Card surface / Modal / Print PDF ]
Style: [ Subtle dot/line grid / Soft editorial mesh / Paper grain noise / Layered SVG wave / Minimal geometric ]
Theme & brand colors (hex): [ Dark / Light / Both ] · ____
Motion: [ Static (fastest) / Subtle CSS drift (prefers-reduced-motion safe) ]
```

## Craft Rules (Anti-Slop)
- Keep contrast low enough that body text stays **≥4.5:1 WCAG AA** on top of the background everywhere.
- Never slap loud rainbow neon blobs behind readable text. Use **max 2–3 desaturated radial stops** at low opacity (`0.06–0.18`).
- Prefer **pure CSS** or tiny inline SVG (`<2 KB`, data-URI `feTurbulence` noise for subtle tactile paper/matte feel).
- Always include **light AND dark CSS variables** and respect `@media (prefers-reduced-motion: reduce)` for any animation.
- Add `pointer-events: none` and `aria-hidden="true"` on decorative layers.

## Output
1. Complete copy-paste **CSS / Tailwind / SVG** snippet (zero external image URLs).
2. Quick **preview note** stating foreground text color + checked contrast guidance.
3. One knob comment line showing what to tweak (opacity, grid size, stop color).

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
