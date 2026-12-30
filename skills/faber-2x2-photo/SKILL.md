---
name: faber-2x2-photo
description: "Prepares print-ready 2x2 inch (51x51 mm, 600x600 px @ 300 DPI) ID photos with verified 50-69% head-height framing, studio background, and strict real-face preservation."
---

# Exact 2x2 Inch ID Photo & Formal Attire Framing (`faber-2x2-photo`)

> Part of **Faber ID Photo** (`faber-id-photo`) · Creative & Media Suite
> Focus: Exact 2x2 inch (51x51 mm) square ID photo geometry (600x600 to 1200x1200 px @ 300 DPI, 24-bit sRGB JPEG <= 240 KB for online portals), head height 1 to 1 3/8 in (25-35 mm = 50-69% of frame height), eye-line alignment, clean solid white/blue/red studio backdrop, and seamless formal attire swaps without altering facial identity.

## 1. When to Activate
Activate `faber-2x2-photo` whenever the user requests **exact 2x2 inch id photo & formal attire framing** — whether they need an exact AI image-editing prompt (for Gemini, ChatGPT, Photoshop Generative Fill, or Canva), a step-by-step editing workflow, verified studio dimensions, or a flat print-ready deliverable.

## 2. Step 1 — Native Interactive Q&A Gate (NEVER Make Users Type "1A, 2B"!)
If the user has NOT already specified the parameters below (and has not said `"skip"` or `"use defaults"`), **STOP and ask FIRST**:
- **USE NATIVE INTERACTIVE UI WIDGETS FIRST:** Always invoke your host's native clickable question/choice widget (e.g., `ask_question`, clickable option buttons/chips, interactive form with an optional free-text input field).
- **STRICTLY BANNED:** NEVER print letter-coded multiple-choice quizzes that force the user to type `"1A, 2A, 3C"` manually!
- **Plain-Chat Fallback (only if your host lacks clickable widgets):** Ask in 1–2 short, natural conversational sentences with quick examples (e.g., *"What coat/shirt color and background would you like — for example, black coat + white background?"*) so the user can reply naturally in plain words.

Collect these missing details cleanly:

1. **Purpose / Agency**
   - Government ID / Civil Service / PRC / NBI
   - Job application / Resume / Corporate ID
   - US Visa / Passport (strict white background, neutral face)
   - School / Licensure / Board exam
   - *Optional custom input:* `____`
2. **Formal Attire Style**
   - American coat / black or navy suit + white shirt + tie
   - Women's formal blazer + collared inner blouse
   - Solid collared polo / button-down shirt (specify color below)
   - Barong Tagalog / Modern Filipiniana or keep original attire
   - *Optional custom input:* `____`
3. **Background Color**
   - Pure Studio White (#FFFFFF)
   - Light / Sky Blue (#CBE4F9)
   - Royal / ID Blue (#1D4ED8)
   - Neutral Studio Gray (#E5E7EB)
   - *Optional custom input:* `____`
4. **Output Format**
   - Single flat 2x2 file (600x600 or 1200x1200 px @ 300 DPI)
   - 4R (4x6 in) print-ready cut sheet with multiple 2x2 copies
   - Both single digital file + 4R print sheet
   - *Optional custom input:* `____`

*Optional extra notes (e.g., exact tie color, glasses, hair preference, or agency name):* `____`

## 3. Step 2 — Verified Technical & Visual Specifications
Apply these verified baselines (and fact-check any named embassy, school, or agency online before finalizing; tag unverified local rules `[VERIFY]`):

| Specification | Verified Baseline |
| :--- | :--- |
| **Canvas Size (Physical)** | 2.0 x 2.0 in (50.8 x 50.8 mm / 51 x 51 mm) |
| **Digital Resolution** | 600 x 600 px min to 1200 x 1200 px max at 300 DPI (sRGB) |
| **Head Height Ratio** | 50% to 69% of total image height (25-35 mm, chin to crown) |
| **Eye-Line Position** | 56% to 69% from the bottom edge of the frame |
| **Digital Portal Cap** | JPEG <= 240 KB for US State Dept online tools ([VERIFY] local portal limits) |

## 4. Step 3 — Deliverable Structure (Flat & Saveable)
Once the user answers (or provides all inputs), deliver a concise, immediately usable response in this exact order:

1. **Verified Spec Summary Table** — Exact physical size (`in`/`mm`), pixel dimensions (`px @ 300 DPI`), color space (`sRGB`), background HEX, attire details, and any `[VERIFY]` agency caveats.
2. **Strict No-AI-Face Inpainting Prompt (Copy-Paste Ready)** — A surgical, zero-slop edit prompt engineered to:
   - **STRICTLY FORBID generating, redrawing, re-lighting, smoothing, or altering the user's real face/head** — keeping the uploaded face 100% natural and pixel-faithful.
   - Inpaint ONLY the clothing below the neck and the clean solid background behind the head.
   - Match the new clothing's lighting, white balance, and subtle camera grain **TO the untouched real face** (never re-lighting the face to look like AI studio slop).
   - Enforce **flat, straight-on, high-resolution non-pixelated framing** (NO 3D frame mockup, NO watermark) + offer the 10-second original-face-on-top layer-mask backup if any generator still drifts.
3. **Manual Photoshop / Canva / GIMP Precision Steps** *(brief, 4–5 concrete steps)* — Exact canvas setup, crop guides, color-spill cleanup, and export settings so users can also execute or refine locally.
4. **Print & Save QA Checklist** — 4–5 rapid pass/fail checks before uploading or printing at a photo shop.

## 5. Strict No-AI-Face Inpainting Prompt Template (Adapt to User's Answers)
> **CRITICAL ANTI-SLOP FACE RULE:** Never tell an image model to "studio-relight", "beautify", "smooth", "remove glare on face", or "sharpen eyes" — those words trigger diffusion models to **re-generate the person's face into AI slop**. Lock the uploaded face/head pixels 100% untouched and match the NEW coat & background TO the real face.

```text
STRICT INPAINTING-ONLY EDIT — DO NOT GENERATE OR REDRAW THE PERSON'S FACE OR BODY:
Keep the person's ENTIRE real face, head, hair, ears, neck, hands, body proportions, posture, expression, natural lighting, shadows, skin pores, blemishes, and original camera grain 100% UNCHANGED, pixel-faithful, and UNTOUCHED from the uploaded photo.
STRICTLY FORBIDDEN ON THE FACE, HEAD, OR BODY: Do NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, whiten, sharpen, or apply "studio lighting" to the face, eyes, nose, lips, skin, hands, or body. The entire person MUST look 100% normal, ordinary, and un-enhanced — like a real everyday photo-shop / DSLR camera photo, NOT an enhanced AI image. Keep natural normal lighting, exact natural facial asymmetry, exact glasses frame shape, exact eye/nose/lip proportions, and natural everyday camera softness (NO HDR enhancement, NO beauty filter, NO artificial skin clarity/sharpening, NO hyper-bright studio flash look, NO symmetrical AI-clone face).
ONLY EDIT BELOW THE NECK AND BEHIND THE HEAD:
1. CLOTHING & REALISTIC PROPORTIONS: Replace ONLY the clothing below the neck with [EXACT_ATTIRE_AND_COLOR]. Keep NATURAL human head-to-shoulder proportions (full realistic adult shoulder width ~2.0x–2.4x head width, natural neck length, visible chest/lapels in the lower 35–42% of the frame — NEVER an oversized bobblehead on narrow/tiny coat shoulders!). Match the new clothing's ordinary everyday lighting, brightness, color temperature, and natural camera softness TO the untouched original face.
2. BACKGROUND ONLY: Replace ONLY the background behind the person with a clean, flat, uniform [BACKGROUND_COLOR_AND_HEX] background while keeping original natural hair strands intact.
3. FRAMING & OUTPUT: Flat, straight-on [TARGET_SIZE] crop with head height occupying [HEAD_RATIO] of the frame, maximum native crisp high resolution (>= 2048 px / 300 DPI), zero pixelation, no frames, no mockups, no borders, no text.
```

> **100% Zero-AI-Face Guarantee (Layer-Mask Backup):** If an AI image generator still subtly alters the face, keep the AI-generated coat + background as the bottom layer and place the **original untouched photo's head/face layer on top** with a soft feathered mask along the collar edge (takes 10 seconds in Photopea, Photoshop, Canva, or Python) — mathematically guaranteeing 0 AI pixels on the user's real face.

## 6. Manual Studio & Export Workflow (Photoshop / Canva / GIMP)
1. **Canvas Setup:** Create an exact `sRGB`, `300 DPI` canvas matching the verified dimensions above (`600×600 px` or `1200×1200 px` for `2x2`, `413×531 px` for `35×45 mm`, `1200×1800 px` for `4R`).
2. **Alignment Guides:** Place horizontal guides for crown, eye-line, chin, and shoulder level so the head height hits the exact target percentage and both shoulders stay symmetric.
3. **Clean Edge & Spill Fix:** Feather hair edges softly (`0.5–1 px` micro-feather, never hard jagged cuts) and neutralize any colored room-wall bounce on the neck or jawline.
4. **Export Settings:** Save a lossless master (`PNG`) plus a portal/print `JPEG` (`92–95%` quality, `24-bit sRGB`, checking `<= 240 KB` if submitting to US State Dept or similar capped portals).

## 7. Verified Color & Contrast Reference Swatches
| Element | Recommended Studio Swatch | Exact HEX | Notes |
| :--- | :--- | :--- | :--- |
| **American Coat / Suit** | True Black / Executive Navy / Charcoal | `#18181B` / `#1E293B` / `#374151` | Matte worsted wool; avoid glossy nylon sheen |
| **Inner Dress Shirt / Blouse** | Crisp White / Pale Sky Blue / Soft Ivory | `#FAFAFA` / `#DBEAFE` / `#F8F6F0` | Press-crisp collar; centered placket |
| **Formal Necktie** | Deep Navy / Executive Burgundy / Slate | `#172554` / `#7F1D1D` / `#334155` | Solid or subtle woven texture; zero cartoon patterns |
| **Collared Polo / Shirt** | Navy / Royal / Burgundy / Forest / Sage | `#1E3A8A` / `#1D4ED8` / `#881337` / `#14532D` / `#4D7C5D` | Avoid white shirt on pure white backdrop |
| **Studio Backdrops** | Pure White / UKVI Gray / Light ID Blue / Royal Blue | `#FFFFFF` / `#EAECEF` / `#CBE4F9` / `#1D4ED8` | Flat uniform light for IDs; subtle vignette for headshots |

## 8. 4R (`4×6 in` / `1200×1800 px` @ 300 DPI) Print-Sheet Math
| Sheet Package | Tiles Included | Tile Pixel Size (@ 300 DPI) | Outer Safe Margin | Print Lab Setting |
| :--- | :--- | :--- | :--- | :--- |
| **6× Standard 2x2** | 2 cols × 3 rows | `580×580 px` (or `600×600` w/ trim) | `3 mm` (`35 px`) | `100% Actual Size` |
| **PH Combo (4× 2x2 + 8× 1x1)** | 4 top `2x2` + 8 bottom `1x1` | `580×580` + `290×290 px` | `3 mm` (`35 px`) | `100% Actual Size` |
| **8× Passport (`35×45 mm`)** | 4 cols × 2 rows (rotated) | `413×531 px` | `3 mm` (`35 px`) | `100% Actual Size` |
| **24× Compact 1x1** | 4 cols × 6 rows | `290×290 px` | `3 mm` (`35 px`) | `100% Actual Size` |

## 9. Source Photo Triage (Fix vs Quick 30-Second Retake)
| Source Issue | Can Edit Cleanly? | Action |
| :--- | :--- | :--- |
| **Casual T-shirt / messy bedroom background** | Yes | Run face-preserving attire & backdrop swap |
| **Slight indoor yellow cast or mild oil shine** | Yes | Neutralize WB to `5400K` + light specular reduction |
| **Compressed Messenger screenshot (`< 450 px`)** | Poor quality | Warn user honestly; ask for original camera file or rear-lens retake |
| **Extreme wide-angle selfie / head turned >20°** | Risk of distortion | Recommend 30-second rear `2x` lens retake at eye level |
| **Glasses blocking eyes on Passport/Visa** | Biometric risk | Advise retaking without glasses (US/Schengen/UKVI/DFA reject glasses) |

## 10. Quick Attire & Studio Prompt Modifiers
| Attire Request | Exact Photographic Prompt Phrase (Zero Slop) |
| :--- | :--- |
| **Black American Coat + Tie** | `tailored matte black worsted-wool notch-lapel suit coat, crisp white cotton poplin dress shirt, centered navy silk tie` |
| **Navy Suit (Open Collar)** | `tailored executive navy wool suit coat over crisp white open-collar dress shirt, clean symmetrical collar points` |
| **Women's Corporate Blazer** | `structured matte navy or black single-breasted blazer over modest white collared blouse, natural hair resting cleanly over shoulders` |
| **Colored Collared Polo / Shirt** | `crisp ironed cotton pique collared polo (or oxford button-down) in [EXACT COLOR], centered placket, symmetrical collar` |
| **Barong Tagalog** | `traditional cream/ecru jusi Barong Tagalog with clean symmetrical vertical pechera embroidery over plain white undershirt` |
| **Modern Filipiniana** | `structured cream or colored Modern Filipiniana butterfly-sleeve bolero with clean balanced neckline and even shoulder framing` |
| **Graduation Toga / Sablay** | `matte black academic graduation gown with neatly pressed pleats and [SCHOOL COLOR] hood/stole (or Sablay) over white collar` |
| **Medical / Corporate Uniform** | `clean ironed white lab coat over neat collared top (or solid corporate polo uniform), blank chest area free of garbled AI text` |

## 11. Lighting & Framing Quick Audit
| Check | Pass Standard | Fail / Fix |
| :--- | :--- | :--- |
| **Eye Level** | Eyes horizontal (`<= 1°` tilt), centered vertically at `56–69%` from bottom | Straighten horizon and re-crop before exporting |
| **Catchlights** | Soft natural daylight reflection in both eyes | Balance key/fill light; never paint fake glowing irises |
| **Collar Seam** | Soft ambient shadow under shirt collar matching real neck tone | Blend neck shadow and remove any ghost T-shirt rim |
| **Hair Edges** | Fine micro-strands cleanly separated from studio backdrop | Re-mask with `0.5–1 px` feather + spill decontamination |
| **File Export** | `sRGB`, `300 DPI` (`600–1200 px` for `2x2`; `1200×1800 px` for `4R`) | Re-export at `100%` scale without social-app compression |

## 12. Common Failure Modes to Prevent
- **Avoid:** Allowing AI image editors to 'beautify' or reshape the person's eyes, nose, jawline, or skin tone.
- **Avoid:** Cropping too close to the hair or leaving too much empty white space above the head (violating 50-69% head ratio).
- **Avoid:** Pasting a flat clipart coat with mismatched lighting direction or a floating hard line at the neck.
- **Avoid:** Delivering a 3D mockup or angled photo-frame preview instead of a flat, straight-on 1:1 printable image.

See [`references/rules.md`](./references/rules.md) for strict identity-preservation rules, biometric compliance guardrails, fact-checking protocol, and anti-slop criteria.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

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
