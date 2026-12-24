---
name: faber-wind
description: Tailwind CSS workflow helper. On non-framework projects, ALWAYS asks the user before using https://cdn.tailwindcss.com (never jsdelivr), and analyzes CSS files to convert simple rules to Tailwind while keeping complex animations and responsive configs in CSS. Use when the user types /faber-wind.
---

# Faber Wind — Tailwind CDN & CSS Conversion Skill

Use `/faber-wind` when setting up Tailwind CSS or converting plain CSS stylesheets into Tailwind utility classes.

## Companion MCP Tools (`faber-wind`)
- `wind_detect_project` — detects framework (Next.js, Vite, Astro, Nuxt, SvelteKit) vs plain HTML/PHP and lists CSS files.
- `wind_generate_cdn_snippet` (**requires `userConfirmed: true`**) — outputs `https://cdn.tailwindcss.com` (**never** jsdelivr) only after asking the user.
- `wind_analyze_css` — maps convertible CSS properties (`flex`, `grid`, `padding`, `margin`, `border-radius`) while flagging complex `@keyframes`, animations, pseudo-elements, and complex `@media` queries to **keep in CSS**.

## Mandatory Rules
1. On **non-framework** projects, **ask the user first**: *"Do you want to use `https://cdn.tailwindcss.com` for Tailwind?"* — never use jsdelivr.
2. Convert simple layout/spacing/typography CSS to Tailwind utilities, and **preserve complex animations & complex responsive media queries** in custom CSS.
3. **Linked Skills**: pair with **`code-basic`** (vanilla HTML/PHP/JS), **`faber-qa-design`** (responsiveness & animation QA), and **`faber-clean-code`** (clean formatting).
