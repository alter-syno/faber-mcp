---
name: faber-graphics
description: Plans and creates specific, non-generic visual assets (logos, icons, SVGs, illustrations, diagrams, social images) with an approval step before creation. Use when the user types /faber-graphics or asks to design or generate any image or visual asset.
---

<img src="./logo.svg" alt="faber-graphics logo" width="36" height="36" />

# Faber Graphics

## Hard rules
1. Ask, plan, get approval, then create.
2. Every asset shows something specific to this product.
3. Original work only: do not copy brand logos, known characters or an artist's specific work.
4. Never pretend an image was generated. If you have no image tool, say so and offer SVG, HTML/CSS render, or a ready-to-use prompt.

## Step 1: Ask (only what is missing), then wait
Purpose and placement; subject and message; colors, style and type (check for existing brand files first); sizes and formats.

## Step 2: Write `graphics_plan.md`, then STOP
Use `references/AssetRules.md`. For a logo, propose 2-3 clearly different concepts. Wait for approval.

## Step 3: Create
- SVG: valid `viewBox`, `<title>` when meaningful, no scripts or external links, no unused `<defs>`.
- Raster: export at the exact size; keep the source file.
- Keep text out of generated photos; add it with HTML or SVG.

## Step 4: Verify
Render each asset and look at it. Check size, clipping, alignment, contrast on light and dark, and legibility at the smallest size. If you cannot view it, say so.

## Report
Files, dimensions, formats, suggested alt text, fonts and licenses used, remaining steps.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
