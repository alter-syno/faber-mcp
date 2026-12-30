---
name: faber-mockup
description: Populate profile avatars and product mockups with realistic, watermark-free free stock images matched to the person's name/gender and the exact product category. Use when the user types /faber-mockup or asks for realistic placeholder profile or product photos.
---

<img src="./logo.svg" alt="faber-mockup logo" width="36" height="36" />

# Faber Mockup

## What this does
Fills your design with realistic sample photos: people for avatars, matching pictures for products.

## How to ask
```
/faber-mockup add photos to the team cards
/faber-mockup add product images to the coffee menu
```

## Words used here
| Word | Meaning |
|---|---|
| Mockup | A sample version of a screen |
| Seed data | Sample records loaded into the app |
| License | The rules for using a photo |
| Attribution | Crediting the photographer |

## Hard rules
1. **Sample content only.** Never present a stock person as a real customer, employee or reviewer. No invented testimonials, reviews or ratings on a live site. Label sample data clearly and remove it before launch.
2. Only free-to-use sources (Unsplash, Pexels, Pixabay) or the user's files. Never watermarked stock sites.
3. Read the current license and API terms before use (attribution, hotlinking, people and brand limits).
4. Never guess a photo URL or ID. Open each one and check it shows the right thing.
5. API keys come from `.env`, server side only. Never hardcode them.
6. Ask before overwriting existing images.

## Matching people
- Use the description the user or data gives. A name alone only suggests a gender; if unclear (Alex, Jordan, Sam), use a neutral avatar or ask.
- Fit the setting (for example, a mix that suits the app's audience) without stereotypes.
- No photos of children. No sensitive contexts (health, debt, crime) with real faces; use initials.
- One person per photo on a screen.

## Matching products
| Item | Good | Bad |
|---|---|---|
| Iced caramel latte | Iced caramel coffee | Hot black coffee |
| Mechanical keyboard | Mechanical keyboard | Laptop on a desk |

Do not show another company's branded product as the user's own.

## Sizes
| Use | Ratio | Width to fetch |
|---|---|---|
| Avatar | 1:1 | 256px |
| Product card | 4:3 | 800px |
| Banner | 16:9 | 1600px |

Use `object-cover`, set width and height, and write useful `alt` text.

## Steps
1. List every image slot and what it needs.
2. Show the plan and source. Ask.
3. Add images and keep a list of source links and photographers (`ImageCredits.md`).
4. Check each loads, matches and crops well on phone and desktop.

## Done when
- [ ] Every slot filled or marked as placeholder
- [ ] Sources recorded
- [ ] Sample data labeled
- [ ] No broken links

## Report format
```
Filled: <slot -> source>
Placeholders left: <list and why>
Before launch: replace sample people and data
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Cannot reach the source | Use initials or a local placeholder and say so |
| Link broke later | Store a licensed copy (`faber-cloudinary`) |
| Old `source.unsplash.com` links | That service is retired; use the official API or a direct photo page |

## Related
`faber-env`, `faber-cloudinary`, `faber-qa-design`.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
