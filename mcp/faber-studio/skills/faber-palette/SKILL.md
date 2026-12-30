---
name: faber-palette
description: Creates cohesive, WCAG-contrast-checked dark and light color palettes with semantic CSS variables (surfaces, borders, text, accent, status).
---

# Faber Palette
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Brand / project type & mood: ____ (e.g., calm reading app, hardware tool, clinic, coffee shop)
Preferred base color or hex (optional): ____
Modes needed: [ Dark + Light / Dark only / Light only ]
Style: [ Neutral + 1 accent / Warm editorial / High-contrast utility / Earthy ]
```

## Craft Rules (Anti-Slop)
- Never default to generic `#0f172a` slate + neon `#7c3aed` purple unless asked.
- Build a **true tonal neutral ramp** (subtle warm or cool tint shared across bg, elevated surface, hover, border, text, muted text).
- Limit accents to **1 primary + optional soft tint + semantic status colors** (success, warning, error).
- Compute **actual WCAG contrast ratios** (never guess!) for `text on bg`, `muted text on bg`, `button text on accent`, and flag any pair below **4.5:1**.
- Output copy-ready `:root` / `[data-theme="dark"]` / `[data-theme="light"]` CSS variables.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
