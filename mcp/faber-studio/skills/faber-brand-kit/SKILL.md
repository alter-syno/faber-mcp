---
name: faber-brand-kit
description: Compiles a complete, consistent visual identity spec (logo brief, font pairing, color tokens, background style, icon rules, and reusable image-prompt style seed).
---

# Faber Brand Kit
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Brand/project name & what it actually does (1 sentence): ____
Audience & personality (3 concrete words — skip "innovative/modern"): ____
Existing logo/colors/fonts (if any): ____
Where it appears: [ Website / App / Social / Print / Pitch deck ]
```

## Deliverable (One Reusable Spec File — `BRAND.md`)
1. **Visual Direction (3 rules + 3 "never do" anti-rules)**
2. **Color Tokens** (light + dark hexes + verified contrast notes)
3. **Typography Pairing** (free Google Fonts / system fallback — Display, Body, Mono — with scale, weights, line-height)
4. **Logo & Icon Rules** (stroke weight, corner radius, monochrome rule, min clear space)
5. **Background & Surface Rules** (elevation, border opacity, noise/grid rules)
6. **Reusable Image-Prompt Style Seed** (1 compact locked paragraph to prepend to future image prompts so every asset looks shot by the same team)
7. **Voice & Copy Rules** (3 real do/don't microcopy examples tailored to the brand)

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
