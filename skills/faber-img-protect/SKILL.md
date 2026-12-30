---
name: faber-img-protect
description: Protect all asset and UI images from casual clicking, dragging, right-click saving, and selection by creating ONE centralized reusable utility file and applying it across all image elements in the codebase. Use when the user types /faber-img-protect.
---

<img src="./logo.svg" alt="faber-img-protect logo" width="36" height="36" />

# Faber Img Protect

## What this does
Makes it harder to casually save your images: no right-click saving, dragging or long-press saving. It uses ONE shared file.

## Be honest first
Tell the user: this is a **deterrent, not protection**. Screenshots, DevTools and direct URLs still work. For real control, use low-resolution or watermarked images, or signed URLs (`faber-cloudinary`).

## How to ask
```
/faber-img-protect protect the gallery images
/faber-img-protect apply to all images in my app
```

## Words used here
| Word | Meaning |
|---|---|
| Context menu | The right-click menu |
| Callout | The phone menu after a long press |
| Utility | One shared file reused everywhere |

## Hard rules
1. ONE utility file. No inline `onContextMenu` or `onDragStart` on each image.
2. Links and buttons around images MUST still work. Never put `pointer-events: none` on a parent.
3. Keep `alt` text and keyboard access.
4. Do not block right-click or text selection on the whole page.
5. Never claim images cannot be copied.

## Where the file goes (follow the project's naming rules first)
| Stack | File |
|---|---|
| React, Next.js, Vue, Svelte | `src/utils/imgProtect.ts` or `.js` |
| Plain HTML | `js/img-protect.js` |

Copy `references/ImgProtect.js` and add types if the project uses TypeScript.

## Mount once
React / Next.js (a client component rendered in the root layout):
```tsx
"use client";
import { useEffect } from "react";
import { initImageProtection } from "@/utils/imgProtect";

export function ImageProtection() {
  useEffect(() => initImageProtection(), []);
  return null;
}
```
Plain HTML:
```html
<script type="module">
  import { initImageProtection } from "./js/img-protect.js";
  initImageProtection();
</script>
```
Modules need a web server; they do not load from a `file://` page.

## Options in HTML
| Attribute | Effect |
|---|---|
| `data-img-allow` on an `<img>` | Leave it normal (downloads, zoom, image maps) |
| `data-img-protect` on a box | For CSS background images |

Images with `pointer-events: none` receive no hover or click of their own. Put tooltips and click handlers on the parent, or use `data-img-allow`.

## Steps
1. Find images, background images and any zoom or lightbox features.
2. Show what will change, including what to exempt. Ask.
3. Add the file and mount it once.
4. Test right-click, drag, long press on a phone, linked images, buttons and newly loaded images.

## Done when
- [ ] One file, mounted once
- [ ] Links and buttons work
- [ ] Zoom and downloads meant to work still work
- [ ] User told the limits

## If something goes wrong
| Problem | What to do |
|---|---|
| Image click stopped working | Move the handler to the parent or add `data-img-allow` |
| "document is not defined" | Call it only in the browser (`useEffect`, `onMounted`) |
| Images inside an iframe or shadow DOM unaffected | Run it inside that document; say so |

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
