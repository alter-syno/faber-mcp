---
name: faber-readable-ui
description: Reviews font sizes, line height, line length, spacing, and reduced-motion support for comfortable reading. Use for font size, spacing, readability, reduced motion.
---

# Faber Readable UI
Read `references/rules.md`.

## Check
- Body text ≥`16px` (avoid tiny `10–11px` for real content), line-height `1.5–1.7`, prose width `≤65–75ch`.
- Avoid justified text walls and all-caps paragraphs.
- Respect `@media (prefers-reduced-motion: reduce)` — pause auto-playing carousels/marquees and drop parallax/bounce.
- Ensure text zoom to **200%** doesn't clip or overlap containers.

## Watch for
- 16px and 1.5 line height are good practice, not WCAG minimums
- Text must resize to 200% and reflow at 320px width
- Layout must survive increased text spacing

## Done when
Findings are split into WCAG failures and comfort improvements.

## Optional apps
If connected, you may offer: design tool or repository (styles). See `references/rules.md`.
