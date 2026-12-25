---
name: faber-motion
description: Scan UI components for missing animations, transitions, and interactivity. Uses Framer Motion, GSAP, or Three.js on web frameworks, or generates a zero-dependency adaptive faber-motion.js script for vanilla HTML/CSS/JS. Use when the user types /faber-motion.
---

# Faber Motion

## What this does
Adds smooth, useful movement so your app feels responsive, without making it slow.

## How to ask
```
/faber-motion find places that need feedback
/faber-motion animate the dialogs and lists
/faber-motion add motion to my HTML site
```

## Words used here
| Word | Meaning |
|---|---|
| Transition | A smooth change between two states |
| Jank | Stuttering movement |
| Reduced motion | A device setting asking for less movement |
| Easing | How speed changes during movement |

## Hard rules
1. Motion must have a purpose: feedback, direction or showing a change.
2. Animate `transform` and `opacity`. Never `transition: all`.
3. Always respect `prefers-reduced-motion: reduce`.
4. Never delay or block the user's task.
5. Plan and ask before editing or installing a library.

## Tools
Use when available. If not, inspect the files and say so.

| Tool | Does |
|---|---|
| `motion_detect_stack` | Finds the framework and animation libraries |
| `motion_scan` | Finds missing transitions, hover/focus states, reduced-motion support |
| `motion_generate_vanilla_js` | Writes `faber-motion.js`; requires `confirm: true` |

## Which library
| Need | Use |
|---|---|
| Hover, focus, simple fade | Plain CSS |
| React / Next.js dialogs, lists, page changes | Motion (formerly Framer Motion): `motion/react` |
| Vue / Nuxt | Built-in `<Transition>`, or `motion-v` |
| Svelte | Built-in transitions |
| Complex scroll timelines | GSAP |
| Real 3D, only if the user wants it | Three.js, loaded lazily with a still fallback |
| Plain HTML | `faber-motion.js` |

Prefer what the project already has. Do not add several libraries for one job.

## Timing
| Action | Duration |
|---|---|
| Button press | 100-150ms |
| Hover, small fade | 150-200ms |
| Dialog, menu | 200-250ms |
| Page or large panel | 250-350ms |

## Examples
### CSS
```css
.button { transition: transform 150ms ease, opacity 150ms ease; }
.button:active { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) {
  .button { transition: none; }
}
```
### React
```tsx
import { motion, useReducedMotion } from "motion/react";

const reduce = useReducedMotion();
<motion.div
  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.2 }}
/>
```
### Plain HTML
```html
<div data-motion="slide-up" data-motion-delay="100">...</div>
<script src="faber-motion.js" defer></script>
```
Values: `fade`, `slide-up`, `scale`. Also `data-motion-tilt` and `data-motion-magnetic`: desktop pointers only, used sparingly. Content must stay visible if the script fails.

## Steps
1. Detect the stack and scan.
2. List places, the effect and why. Wait for approval.
3. Add one component at a time.
4. Test on a phone width, keyboard and reduced motion.

## Done when
- [ ] Every animation has a purpose
- [ ] Reduced motion works
- [ ] No layout shift or sideways scroll
- [ ] Build passes

## Report format
```
Added: <component, effect, reason>
Library: <name or CSS only>
Tested: <what>
Not tested: <what>
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Stutter | Remove width, height, top and heavy blur animations |
| Exit animation missing | Wrap with `AnimatePresence` and give a stable `key` |
| Server component error (Next.js) | Move motion into a small `"use client"` component |
| Page feels slow | Shorten or remove effects; lazy load heavy libraries |

## Related
`faber-qa-design` for glitches and overflow.
