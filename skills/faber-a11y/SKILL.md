---
name: faber-a11y
description: Runs a full accessibility checklist across semantic HTML, ARIA, focus states, keyboard flow, contrast, and tap targets.
---

# Faber A11y
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Code/page to audit (paste HTML/JSX/CSS or describe UI): ____
Stack: [ Plain HTML / React/Next.js / Vue / Svelte / Mobile ]
Target level: [ WCAG 2.2 AA (default) / AAA ]
```

## Audit Order (Highest Impact First)
1. **Keyboard & Focus:** reachable with Tab, visible focus ring, no traps, Escape closes modals/menus.
2. **Names & Semantics:** real `<button>`/`<a>`, labeled inputs, single logical heading hierarchy (`h1`→`h2`→`h3`).
3. **Color & Contrast:** text ≥4.5:1 (≥3:1 large text/UI), never rely on color *alone* for status.
4. **Media & Motion:** meaningful `alt`, captions, `prefers-reduced-motion`, tap targets ≥24×24px (44×44px mobile ideal).
Output ranked table + drop-in code fixes.
