---
name: faber-img-prompt
description: Builds specific, non-generic image prompts (subject, lighting, lens, materials, negatives, aspect ratio) tailored to Flux, Imagen, Midjourney, GPT Image, or Stable Diffusion.
---

# Faber Img Prompt
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Subject & exact action/object: ____
Target model: [ Imagen / GPT Image / Flux / Midjourney / Stable Diffusion / Not sure ]
Look & medium: [ Documentary photo / Studio product / Editorial illustration / Print poster / Isometric diagram ]
Aspect ratio & placement: [ 16:9 hero / 1:1 avatar / 4:5 social / 9:16 mobile / 21:9 banner ]
Color mood & real reference: ____
Exact text inside image (if any): ____ (default: NONE)
```

## Prompt Architecture (Every Time)
Build **one primary prompt + one tighter alt** using this exact order:
1. **Subject + concrete physical detail:** age/material/wear/texture (e.g., *brushed aluminum kettle with faint water spots*, not *modern sleek kettle*).
2. **Environment & spatial layering:** foreground, midground, background, negative space (tell where UI text sits if hero image).
3. **Composition & camera:** framing (tight close-up / waist-up / wide), focal length (e.g., 35mm street, 85mm portrait, 50mm product), aperture/DOF, angle.
4. **Lighting source & color temp:** directional key light (e.g., *soft overcast north window at 5600K from camera-left*, *warm tungsten desk lamp 3000K*), shadow quality, rim/bounce.
5. **Color discipline & film/print feel:** limit to 2–3 dominant colors + 1 accent; natural grain/matte finish instead of plastic gloss.
6. **Negative / Avoid list:** explicitly exclude gibberish text, extra fingers/limbs, oversaturated HDR, plastic sheen, neon-purple glow, watermarks, centered stock symmetry.

## Output Format
- **Model-formatted Prompt** (ready to paste)
- **Settings** (aspect ratio, style/raw flags if applicable)
- **Avoid / Negative Prompt**
- **Checkpoints** (2 things to inspect on the generated output before keeping it)

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face Mandate (Real User Photos)
- **NEVER Regenerate Real People's Faces:** Whenever the user supplies a real photo or selfie of a person, **strictly DO NOT regenerate, redraw, re-light, smooth, beautify, or replace their face**. Treat the real face, head, eyes, skin texture, pores, expression, and camera grain as **100% frozen and untouched**.
- **Inpaint Only Outside the Face:** Edit ONLY the requested clothing below the neck or the background behind the person, and match the new attire/background lighting and grain **to the original untouched face** (never put "studio-quality face lighting" or "beautify skin" in prompts, as that causes AI-slop faces).
- **Zero-AI-Face Composite Backup:** If an AI editor still alters facial pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face/head on top** so 0 AI pixels touch the person's face.
