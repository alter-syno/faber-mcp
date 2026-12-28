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
