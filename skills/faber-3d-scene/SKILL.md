---
name: faber-3d-scene
description: Builds clean, performant Three.js / React Three Fiber or Blender Python scenes with proper lighting rigs, materials, camera framing, and reduced-motion fallbacks.
---

# Faber 3d Scene
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Target: [ Three.js vanilla / React Three Fiber / Blender Python script ]
Scene purpose: [ Subtle hero background / Interactive product viewer / Stylized diorama / Abstract sculpture ]
Visual style & materials: [ Matte clay / Brushed metal / Architectural concrete / Low-poly / Frosted glass ]
Performance budget: [ Lightweight mobile-safe / Desktop showcase ]
Theme & palette (hex): ____
```

## Engineering Rules
- Use a **real 3-point lighting rig** (key light + soft fill/hemisphere + subtle rim) — never flat ambient-only lighting or blown-out bloom.
- Cap pixel ratio (`Math.min(window.devicePixelRatio, 2)`), dispose geometries/materials/textures on unmount, and pause/flatten animation when `prefers-reduced-motion: reduce`.
- Avoid generic floating neon wireframe spheres or rainbow torus knots unless explicitly requested.
- Output clean, runnable code with clear camera FOV/position and 3–4 marked tweakable constants at the top.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
