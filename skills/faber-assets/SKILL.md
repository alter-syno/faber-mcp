---
name: faber-assets
description: Scan local images and SVGs, minify SVG markup, audit HTML/JSX/TSX for missing img alt attributes, and verify favicon/OG assets via the faber-assets MCP server.
---

# Faber Assets — Agent Skill Guide

Use `faber-assets` alongside `faber-graphics` and `seo-master` to keep media assets lightweight and accessible.

## Tools
- `assets_scan` — list image/SVG assets sorted by byte size to spot oversized files.
- `svg_minify` — strip comments and redundant whitespace from SVG markup safely.
- `alt_text_audit` — find `<img>` tags missing `alt` attributes across HTML/JSX/TSX files.
- `favicon_checklist` — verify `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og.png`, and web manifest files.

## Recommended Workflow
1. Run `assets_scan` and `favicon_checklist` during pre-launch SEO/UI audits.
2. Run `alt_text_audit` and fix accessibility gaps with meaningful descriptions (or `alt=""` for purely decorative images).
3. Use `svg_minify` to reduce inline SVG bloat before embedding icons.
