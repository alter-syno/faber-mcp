---
name: faber-id-photo
description: "2x2, 1x1, passport, visa & formal attire ID photos: American coat/suit, blazer, colored collared shirt, Barong Tagalog, graduation toga, natural retouch, and 4R print sheets."
---

# Faber ID Photo (`faber-id-photo`)

> **Suite Router · 11 Skills** (1 router + 10 specialist skills)
> Strict real-face identity preservation, verified official ID/biometric specs, flat print-ready 300 DPI / 4R output, and interactive ask-first Q&A.

## 1. Purpose & Routing Scope
Use `faber-id-photo` when the user needs help with **2x2 / 1x1 / passport / visa ID photos, formal attire swaps (American coat/suit, women's blazer, colored collared shirt, Barong Tagalog, Filipiniana, graduation toga), studio headshots, uniform IDs, natural retouching, or print-ready 4R cut sheets**.

Route immediately to the matching specialist skill below — never guess specs or deliver generic advice:

| Skill | Title | Best For |
| :--- | :--- | :--- |
| `faber-2x2-photo` | Exact 2x2 Inch ID Photo & Formal Attire Framing | Prepares print-ready 2x2 inch (51x51 mm, 600x600 px @ 300 DPI) ID photos with verified 50-69% head-height framing, studio background, and strict real-face preservation. |
| `faber-1x1-photo` | Compact 1x1 & 1.5x1.5 Inch ID Photo Framing | Builds sharp 1x1 inch (25.4x25.4 mm) and 1.5x1.5 ID photos with tighter collar framing and high-DPI sharpening so faces stay crisp at small print sizes. |
| `faber-passport-pic` | ICAO 9303 Biometric Passport & Visa Photo Compliance | Enforces verified ICAO 9303 biometric rules for Schengen/EU (35x45 mm), US (2x2 in), UKVI digital (600x750 px), and Philippine DFA on-site photo requirements. |
| `faber-coat-suit` | Formal American Coat / Business Suit & Tie Attire Swap | Creates realistic, identity-safe formal American coat (business suit, dress shirt, tie/open-collar) attire swaps with natural neck blending and studio lighting. |
| `faber-blazer-lady` | Women's Formal Blazer & Corporate Blouse Studio Attire | Swaps casual tops into tailored women's corporate blazers, collared blouses, or smart-formal office attire with natural shoulder drape and clean hair-over-blazer blending. |
| `faber-collar-shirt` | Colored Collared Shirt, Polo & Smart-Casual Attire Swap | Swaps everyday tops into clean collared polo shirts or button-down shirts in any requested color matched to skin undertone and ID background contrast. |
| `faber-barong-attire` | Formal Barong Tagalog & Modern Filipiniana Studio Attire | Generates authentic, identity-preserving Barong Tagalog and Modern Filipiniana / Mestiza formal portrait attire for government, academic, oath-taking, and corporate IDs. |
| `faber-toga-grad` | Graduation Toga, Sablay, Hood & Academic Cap Portrait | Prepares clean, identity-safe graduation portrait specs and attire prompts for academic togas, university hoods/stoles, Sablay sashes, and mortarboard caps. |
| `faber-id-retouch` | Natural Identity-Safe ID Photo Cleanup & Retouching | Cleans up flyaway hairs, oily forehead shine, uneven shadows, and distracting backgrounds while strictly keeping the person's real face, pores, and identity intact. |
| `faber-id-sheet` | Print-Ready 4R / 3R Photo-Paper ID Cut Sheet Layout | Arranges exact 2x2, 1x1, and 35x45 mm ID photos onto saveable 4R (4x6 in) or 3R photo-paper templates at 300 DPI with crisp cut guides for any photo shop. |

## 2. Mandatory Interactive Ask-First Gate
Before generating prompts, edit instructions, or flat print layouts, **STOP and ask** any missing key inputs using your host's NATIVE clickable interactive choice widget + optional custom input field (NEVER make the user manually type `1A, 2B` codes — if no widget exists, ask in 1–2 short natural plain-language sentences), unless the user already provided every detail or explicitly said `"skip"` / `"use defaults"`:

1. **Photo Type & Exact Size** — `2x2 in` / `1x1 in` / `35x45 mm Passport/Visa` / `LinkedIn Headshot` / `4R Print Sheet` (Optional custom size: `____`)
2. **Attire & Color** — `American coat & tie` / `Women's blazer` / `Colored collared polo or shirt` / `Barong or Filipiniana` / `Graduation toga` / `Uniform` / `Keep original` (Optional color/details: `____`)
3. **Background Color** — `Pure White (#FFFFFF)` / `Light Blue` / `Royal Blue` / `Neutral Studio Gray` (Optional HEX/notes: `____`)
4. **Deliverable Mode** — `Flat single digital image (300 DPI)` / `4R print-ready cut sheet` / `Exact AI edit prompt + capture/export spec` (Optional notes: `____`)

## 3. Non-Negotiable Quality & Identity Rules
1. **Strict No-AI-Face / Pixel-Locked Real-Face Rule:** NEVER regenerate, redraw, re-light, smooth, beautify, or replace the user's real face from their uploaded photo/selfie. Treat the real face, head, eyes, skin pores, expression, and camera grain as **100% frozen and untouched** — inpaint ONLY the clothing below the neck and the background behind the head, matching the new coat/shirt's lighting and grain TO the real face (never trigger AI-slop face regeneration).
2. **Flat Print-Ready Output First:** Always produce or specify a **flat, straight-on, un-mocked, 300 DPI print-ready image or 4R cut sheet** so the user can save and print directly at any photo shop — never wrap an ID photo inside a 3D frame mockup unless explicitly requested.
3. **Strict Online Fact-Checking:** Verify current embassy, DFA, PRC, UKVI, or university photo rules online when an agency is named. Tag any unverified local requirement `[VERIFY]`. Never fabricate official dimensions or fees.
4. **Zero AI Slop:** No filler intros, no generic photography clichés, no invented pixel counts. Deliver exact dimensions (mm, inches, px @ 300 DPI), copy-pasteable face-preserving edit prompts, and concrete QA checks.

## 4. Quick Verified Reference Table
| Standard | Physical Size | Pixels @ 300 DPI | Head Height | Key Compliance Rule |
| :--- | :--- | :--- | :--- | :--- |
| **US 2x2 / Standard 2x2** | `2.0 × 2.0 in` (`51×51 mm`) | `600×600` to `1200×1200 px` | `50%–69%` (`25–35 mm`) | Pure white backdrop, neutral face, no glasses (`<= 240 KB` JPEG online) |
| **Compact 1x1** | `1.0 × 1.0 in` (`25.4×25.4 mm`) | `300×300 px` (`600×600` master) | `55%–68%` | Tight collar framing, crisp eye sharpening |
| **ICAO 9303 / Schengen** | `35 × 45 mm` | `413 × 531 px` | `70%–80%` (`32–36 mm`) | Plain white/off-white, closed mouth, no glasses, taken within 6 months |
| **UKVI Digital Visa** | Digital upload | Min `600 × 750 px` | Standard biometric | Light grey or plain cream backdrop, `50 KB–6 MB` JPEG, no glasses |
| **PH DFA ePassport** | Captured on-site | N/A (live capture) | DFA biometric | No printed photo needed; collared/sleeved attire, no glasses/colored contacts |
| **4R Print Sheet** | `4.0 × 6.0 in` (`102×152 mm`) | `1200 × 1800 px` | N/A (layout sheet) | Fits `6×` `2x2` OR `4×` `2x2` + `8×` `1x1` OR `8×` `35x45 mm` |

## 5. Universal Studio Attire & Background Contrast Matrix
| Attire Choice | Best Backgrounds | Avoid | Key Fit & Lighting Note |
| :--- | :--- | :--- | :--- |
| **Black / Navy American Coat + White Shirt + Tie** | Pure White (`#FFFFFF`), Light Blue (`#CBE4F9`), Soft Gray (`#E5E7EB`) | Dark Charcoal without rim light | Matte worsted wool texture; centered tie knot; soft shadow under collar |
| **Charcoal Coat + Sky-Blue Shirt** | Pure White, Soft Neutral Gray | Bright Royal Blue (clashes) | Balanced contrast for warm and neutral skin undertones |
| **Women's Black / Navy Blazer + White Blouse** | Pure White, Sky Blue, Warm Cream | Busy bokeh on official IDs | Preserve natural hair strands draping over blazer shoulders |
| **Colored Collared Polo / Button-Down** | Pure White (for dark/mid shirts), Soft Gray or Blue (for white shirts) | White shirt on pure white backdrop | Keep placket centered vertically; avoid micro-stripes (moire risk) |
| **Barong Tagalog / Modern Filipiniana** | Soft Neutral Gray (`#E5E7EB`), Royal/Light Blue, or White w/ rim light | Cluttered room walls | Clean white undershirt subtly visible; symmetrical pechera embroidery |
| **Graduation Toga / Sablay** | Pure White, Studio Gray, Classic Blue | Crooked floating cap | Verify exact university hood/tassel/Sablay shoulder rule `[VERIFY]` |

## 6. Studio-to-Print Export & Handoff Protocol
1. **Color Space:** Always export `24-bit sRGB` (never Adobe RGB or CMYK for photo-lab inkjet/silver-halide printers).
2. **Resolution:** `300 DPI` minimum for `2x2` (`600x600 px`) and `35x45 mm` (`413x531 px`); `600 DPI` master (`600x600 px`) recommended for `1x1` so eyes stay sharp.
3. **4R Photo-Lab Sheet (`4x6 in` / `1200x1800 px` @ 300 DPI):** Include a `3 mm` outer safety margin for borderless lab printers and faint `0.5 px` `#CCCCCC` cut lines. Tell the print shop: **"Print Actual Size / 100% — Do NOT Fit to Page."**
4. **Source Photo Hygiene:** Never start from a compressed Messenger/WhatsApp screenshot (`< 500 px`). Capture with the rear `2x` smartphone lens (`50–85 mm` equiv) facing indirect window light, `1 m` in front of a plain wall, and transfer via USB/Drive/AirDrop/Document mode.

See [`references/rules.md`](./references/rules.md) for full routing rules, identity-lock guardrails, and QA checklists.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.

## Mandatory Source-Photo Inspection Gate (STOP Before Generating!)
Before generating ANY 2x2, 1x1, passport, or headshot edit from a user's uploaded photo, **INSPECT THE UPLOADED PHOTO FIRST**:
- **STOP AND WARN THE USER** if the uploaded image is:
  1. A **mirror selfie** (holding a phone, mirror glare/dust, far away),
  2. **Dark / dim / heavy overhead shadow** where facial details are lost,
  3. A **phone screenshot with status/navigation bars** instead of the original camera photo,
  4. A **small/distant face** (face occupies `< 25%` of frame width or `< 400 px`), or
  5. **Angled/sideways** instead of straight-on eye level.
- **Why:** When an image model tries to upscale a tiny, dark, distant mirror selfie into a bright 2x2 portrait, it is mathematically forced to **hallucinate and invent 70%+ of the person's facial features** (thickening lips, widening the jaw, changing glasses frames, and creating fake hyper-sharp AI skin pores that look like a stranger).
- **What to Tell the User:** Politely pause and ask for a **10-second front-facing chest-up photo in bright natural window light** (no mirror, head & shoulders filling the frame, original photo file — NOT a screenshot) so their real face stays 100% natural. Only proceed with the low-res/dark photo if the user explicitly says `"generate anyway"` (and warn them that facial likeness will drift).
- **Preserve Natural Asymmetry & Camera Softness:** Never over-sharpen skin into synthetic AI pores, never force uncanny left-right facial symmetry, and keep exact original glasses frame geometry, lip shape, nose width, and eye proportions untouched.
