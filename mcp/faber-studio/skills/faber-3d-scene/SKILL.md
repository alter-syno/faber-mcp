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
