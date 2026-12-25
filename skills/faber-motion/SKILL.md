---
name: faber-motion
description: Scan UI components for missing animations, transitions, and interactivity. Uses Framer Motion, GSAP, or Three.js on web frameworks, or generates a zero-dependency adaptive faber-motion.js script for vanilla HTML/CSS/JS. Use when the user types /faber-motion.
---

# Faber Motion — Adaptive UI Animation & Interactivity Skill

Use `/faber-motion` to make static interfaces feel responsive, smooth, and interactive — without jank or bloated bundles.

## Companion MCP Tools (`faber-motion`)
- `motion_detect_stack` — detects framework (Next.js, React, Vue, Svelte, Astro, Nuxt) vs vanilla HTML/CSS/JS and lists installed animation libraries.
- `motion_scan` — scans UI components for missing animations, transitions, hover/focus interactions, and `prefers-reduced-motion` support.
- `motion_generate_vanilla_js` (**requires `confirm: true`**) — writes a zero-dependency adaptive `faber-motion.js` for plain HTML/CSS/JS sites.

## Stack-Specific Motion Strategy
- **Web Frameworks (React / Next.js / Vue / Svelte / Astro)**:
  - **Framer Motion** — UI springs, layout transitions, mount/exit animations, hover/tap gestures.
  - **GSAP** — complex scroll-triggered timelines and staggered hero reveals.
  - **Three.js** — subtle 3D scenes, particle backgrounds, and interactive WebGL canvases.
- **Vanilla HTML / CSS / JS**:
  - Run `motion_generate_vanilla_js` (after user confirmation) to create `faber-motion.js` with `data-motion="fade|slide-up|scale"`, `data-motion-delay="ms"`, `data-motion-tilt`, and `data-motion-magnetic`.

## Performance & Accessibility Rules
1. Animate `transform` and `opacity` only (never `transition: all`).
2. Always respect `prefers-reduced-motion: reduce`.
3. Pair with **`faber-qa-design`** to catch animation glitches or overflow.
