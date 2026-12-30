---
name: faber-assets
description: Scan local images, SVGs, logos, and icons via the faber-assets MCP server — ensures known brand marks (Google, GitHub, Stripe, etc.) use their real official logo instead of fake letter badges or generic icons, minifies SVGs, audits alt text, and checks favicons/OG images. Use when the user types /faber-assets.
---

# Faber Assets

## What this does
Keeps your logos, icons and images real, small and readable for everyone.

## How to ask
```
/faber-assets check the sign in buttons
/faber-assets find large images
/faber-assets check my favicon and social preview
```

## Words used here
| Word | Meaning |
|---|---|
| SVG | A sharp image made of shapes |
| Minify | Make a file smaller without changing how it looks |
| Alt text | A description read by screen readers |
| Favicon | The small icon on a browser tab |
| OG image | The preview picture when a link is shared |

## Hard rules
1. Known brands use their REAL official logo. Never a letter badge (`G`), emoji or look-alike icon.
2. Get it from the brand's official kit first. Simple Icons (`https://simpleicons.org/`) is a fallback: it is one-color and does not include every brand.
3. Follow the brand's usage rules. Do not redraw, recolor (unless allowed), stretch or invent a logo. If you cannot get it, say so and ask for the file.
4. Sign-in buttons follow the provider's button guidelines (Google's "G" has set colors).
5. Audit first. Ask before replacing, overwriting or deleting.

## Tools
Use when available. If not, do the work with file search and say so.

| Tool | Does |
|---|---|
| `assets_audit_brands` | Finds fake or generic brand marks in HTML, JSX, TSX, Vue, Svelte |
| `assets_scan` | Lists images by size |
| `svg_minify` | Removes comments and extra spaces |
| `alt_text_audit` | Finds `<img>` without `alt` |
| `favicon_checklist` | Checks `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og.png`, manifest |

## Steps
1. Run the audits.
2. Report file, line, problem and fix. Wait for approval.
3. Apply approved fixes.
4. View the result on light and dark backgrounds.

## Guide
### Buttons
Bad: `<span>G</span> Continue with Google`
Good: official logo SVG + "Continue with Google"

### Alt text
| Image | Alt |
|---|---|
| Meaningful | Describe it: `alt="Iced latte in a glass"` |
| Decorative | Empty: `alt=""` |
| Logo next to its name | Empty, to avoid reading it twice |
| Logo that is a link alone | Where it goes: `alt="Home"` |

### Sizes to aim for
Icons under 5 KB, content images under 200 KB, social preview 1200x630. These are targets, not laws.

### Safe minify
Keep `viewBox`, `<title>`, ids in use and licenses. Compare before and after.

## Done when
- [ ] No fake brand marks
- [ ] Images have correct `alt`
- [ ] Favicon and preview files checked
- [ ] Changed images look the same

## Report format
```
Brands: <file:line, problem, fix>
Large files: <name, size>
Missing alt: <file:line>
Missing icons: <list>
Fix which ones?
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Logo missing from Simple Icons | Use the official brand page or ask the user |
| SVG broke after minify | Restore from git |
| Logo invisible in dark mode | Use the brand's approved light version |

## Related
`faber-cloudinary` (uploaded images), `faber-qa-design` (visual check), `faber-graphics` (your own artwork).

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
