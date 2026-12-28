---
name: faber-wallpaper
description: Designs cohesive desktop, ultrawide, and phone wallpaper specs with real resolutions, clock/icon safe zones, and non-generic visual prompts.
---

# Faber Wallpaper
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Device & resolution: [ Desktop 16:9 (1920x1080/4K) / Ultrawide 21:9 / Phone 9:19.5 / Tablet ]
Visual mood: [ Calm minimalist / Architecture / Nature macro / Tactile abstract / Dark OLED-friendly ]
Color range (hex or real palette): ____
Safe zone to keep empty: [ Top-center (phone clock) / Left edge (desktop icons) / Center ]
```

## Craft Rules
- Keep **30–50% calm negative space** in the safe zone so icons, widgets, and lock-screen clocks stay legible without drop shadows.
- For **OLED dark wallpapers**, use deep charcoal/true-black `#000000–#121214` pockets rather than muddy mid-grey gradients.
- Avoid noisy high-frequency patterns directly behind app icons or text.
- Provide exact **export dimensions**, **safe-zone sketch (ASCII or %, e.g. top 30% clean)**, **model-ready prompt + negatives**, and a **quick CSS fallback** if they want an instant flat/grain wallpaper right now.
