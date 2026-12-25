---
name: faber-img-protect
description: Protect all asset and UI images from casual clicking, dragging, right-click saving, and selection by creating ONE centralized reusable utility file and applying it across all image elements in the codebase. Use when the user types /faber-img-protect.
---

# Faber Img Protect — Centralized Non-Clickable & Download-Deterrent Image Utility

Use `/faber-img-protect` whenever the user wants images across their app to be **non-clickable, non-draggable, and deterred from casual right-click/save downloads**, managed from **one single centralized utility file**.

## Core Rules

1. **Create ONE Centralized Utility File** (adapt extension to the project stack):
   - **JS / TS / React / Next.js / Vue / Svelte:** `src/utils/imgProtect.ts` (or `src/utils/imgProtect.js`)
   - **Vanilla HTML / CSS / JS:** `js/img-protect.js` (linked once globally in `<head>` or before `</body>`)
   - **Never** copy-paste inline `onContextMenu` / `onDragStart` handlers separately onto every `<img>` when the centralized utility can handle them cleanly.

2. **What the Centralized Utility Must Do**
   - Block right-click (`contextmenu`) on protected images (`<img>`, `<picture>`, `.protected-img`, `[data-img-protect]`).
   - Block drag-to-save (`dragstart`) and set `draggable="false"`.
   - Disable user selection and iOS/mobile long-press callout (`user-select: none; -webkit-user-drag: none; -webkit-touch-callout: none;`).
   - Disable clicking on non-interactive images (`pointer-events: none;`) **without breaking** images inside intentional links/buttons (use a wrapper overlay or apply `pointer-events: none` to the `<img>` itself while keeping the parent `<button>`/`<a>` clickable).
   - Automatically observe dynamically rendered images (e.g., via `MutationObserver`) so lazy-loaded/SPA images are protected too.

3. **Reference Implementation (Single Centralized File)**
   ```js
   // img-protect.js (or adapt to src/utils/imgProtect.ts)
   export function initImageProtection(selector = 'img, picture, [data-img-protect]') {
     if (typeof document === 'undefined') return () => {};

     const styleId = 'faber-img-protect-style';
     if (!document.getElementById(styleId)) {
       const style = document.createElement('style');
       style.id = styleId;
       style.textContent = `
         ${selector} {
           -webkit-user-drag: none;
           -webkit-touch-callout: none;
           user-select: none;
           -webkit-user-select: none;
           pointer-events: none;
         }
         [data-img-protect-wrap] {
           position: relative;
           user-select: none;
           -webkit-touch-callout: none;
         }
       `;
       document.head.appendChild(style);
     }

     const isProtected = (target) =>
       target instanceof Element && Boolean(target.closest(selector + ', [data-img-protect-wrap]'));

     const block = (e) => { if (isProtected(e.target)) e.preventDefault(); };
     document.addEventListener('contextmenu', block, true);
     document.addEventListener('dragstart', block, true);

     const mark = (root = document) => {
       root.querySelectorAll(selector).forEach((el) => el.setAttribute('draggable', 'false'));
     };
     mark();

     const observer = new MutationObserver(() => mark());
     observer.observe(document.documentElement, { childList: true, subtree: true });

     return () => {
       document.removeEventListener('contextmenu', block, true);
       document.removeEventListener('dragstart', block, true);
       observer.disconnect();
     };
   }
   ```

4. **Be Honest About Client-Side Limits**
   - Always tell the user clearly: client-side JS/CSS blocks **casual** clicking, dragging, right-click saving, and long-press saving, but **cannot prevent** screenshots, screen recording, or DevTools network downloads. For true asset restriction, recommend signed/watermarked URLs (e.g., via **`faber-cloudinary`**).

5. **Workflow**
   1. Scan the project for all `<img>`, `<picture>`, and background asset containers.
   2. Create the **single centralized utility file** matching the project stack.
   3. Mount it **once** at the app root (`layout.tsx`, `main.tsx`, `App.vue`, or base HTML template).
   4. Keep clickable cards/buttons working by placing `pointer-events: none` on the `<img>` only, never disabling the parent `<a href>` / `<button>`.
   5. Run **`faber-qa-design`** afterward to confirm layout and interactions still work cleanly.
