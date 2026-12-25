---
name: faber-assets
description: Scan local images, SVGs, logos, and icons via the faber-assets MCP server — ensures known brand marks (Google, GitHub, Stripe, etc.) use their real official logo instead of fake letter badges or generic icons, minifies SVGs, audits alt text, and checks favicons/OG images. Use when the user types /faber-assets.
---

# Faber Assets — Real Brand Logos, Icons & Media Auditor

Use `/faber-assets` to keep logos, icons, and images **authentic, lightweight, and accessible**.

## Companion MCP Tools (`faber-assets`)
- `assets_audit_brands` — scans HTML/JSX/TSX/Vue/Svelte for known brands (Google, GitHub, Stripe, Apple, Microsoft, Supabase, Vercel, Netlify, Render, Docker, etc.) shown as single-letter badges (e.g. `G` for Google), wrong generic icons, or plain text instead of the **real official SVG logo**.
- `assets_scan` — lists image/SVG assets sorted by byte size.
- `svg_minify` — strips comments and redundant whitespace from SVG markup safely.
- `alt_text_audit` — finds `<img>` tags missing `alt` attributes.
- `favicon_checklist` — verifies `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og.png`, and web manifest.

## Strict Real-Brand Rule
- Whenever a UI displays a known brand (e.g., **"Continue with Google"**, **"Sign in with GitHub"**, **"Powered by Stripe"**), **NEVER** substitute a single letter (`G`), emoji, or unrelated generic icon.
- Replace it with the **real official SVG logo** (official brand kit or Simple Icons: `https://simpleicons.org/`).
- Pair with **`faber-cloudinary`** for uploaded raster images and **`faber-qa-design`** for visual QA.
