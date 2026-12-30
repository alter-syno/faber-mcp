---
name: faber-studio
description: Router for Faber Studio — picks the right anti-slop generation skill for image prompts, CSS/SVG backgrounds, wallpapers, music/SFX, voice scripts, video shots, 3D scenes, palettes, and brand kits.
---

# Faber Studio (Router)
Read `references/rules.md` first. Pick one skill and hand over:

| Goal | Skill | Output |
| :--- | :--- | :--- |
| Photoreal/editorial/illustration image prompt | `faber-img-prompt` | Model-tuned prompt + negatives |
| Web/app background (zero API) | `faber-background` | Copy-ready CSS / SVG code |
| Desktop/mobile wallpaper brief & layout | `faber-wallpaper` | Resolution, safe-zone & prompt spec |
| Music/song prompt (Suno, Udio, Lyria) | `faber-music-prompt` | BPM, key, instruments & structure |
| UI/game SFX prompt or Web Audio synth | `faber-sfx-prompt` | Audio spec or runnable JS synth |
| Voiceover / TTS script (ElevenLabs, etc.) | `faber-voice-script` | Paced script with pause/emphasis cues |
| Shot-by-shot AI video prompt (Veo, Sora, etc.) | `faber-video-prompt` | Storyboarded motion & continuity |
| Interactive 3D web/Blender scene | `faber-3d-scene` | Clean Three.js / R3F / Python rig |
| Accessible color palette & CSS tokens | `faber-palette` | Dark/light tokens + WCAG contrast |
| Cohesive project visual identity | `faber-brand-kit` | Reusable design + prompt style seed |

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
What are you creating?: [ Image / Background / Wallpaper / Music / SFX / Voice / Video / 3D / Palette / Brand Kit ]
Target tool or stack (optional): ____
Mood / real-world reference (skip vague words like "cool"): ____
```

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
