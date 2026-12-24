---
name: faber-cloudinary
description: Enforce storing all image types in Cloudinary (never local disk or DB blobs), verify masked Cloudinary env configuration, scan local media assets, and always ask the user first before deciding storage for non-image assets. Use when the user types /faber-cloudinary.
---

# Faber Cloudinary — Media Storage Policy Skill

Use `/faber-cloudinary` whenever a project handles uploads, avatars, galleries, thumbnails, icons, or media assets.

## Companion MCP Tools (`faber-cloudinary`)
- `cloudinary_check_config` — checks `.env*` files for Cloudinary keys (`CLOUDINARY_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) **without printing raw secret values**.
- `cloudinary_scan_local_images` — separates local **images** (MUST go to Cloudinary) from **other assets** (ASK user first).
- `cloudinary_upload_policy` — returns standard folder, transformation (`f_auto,q_auto`), and security rules.

## Mandatory Storage Policy
1. **ALL image types → FORCE Cloudinary**: PNG, JPG/JPEG, WebP, GIF, AVIF, BMP, TIFF, HEIC/HEIF, SVG, ICO user uploads must be stored in Cloudinary — **never** save uploaded images to local disk or database blobs.
2. **Other assets → ASK the user first**: For videos (`.mp4`, `.mov`, `.webm`), audio (`.mp3`, `.wav`), PDFs, Office docs, and archives (`.zip`), ask the user whether to store them in Cloudinary or another object store (R2, S3, Supabase Storage) before implementing.
3. **Security**: Never expose `CLOUDINARY_API_SECRET` in frontend code. Use server-side signed uploads or tightly scoped unsigned presets.
4. **Performance**: Default delivery URLs to `f_auto,q_auto` for automatic format and quality optimization.
