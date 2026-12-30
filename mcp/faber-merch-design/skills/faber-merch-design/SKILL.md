---
name: faber-merch-design
description: Entry point and router for Faber Merch Design (10 specialist skills) — Graphic design for print & apparel: flat jersey artwork, shirt graphics, high-impact tarps, print typography, print color palettes, portrait cutouts, seamless patterns, approval mockups, Canva/AI print export, and event themes.
---

# Faber Merch Design Router (`faber-merch-design`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** ALWAYS deliver flat 2D saveable design templates/SVGs FIRST (NOT mockup-only!), strict print readability & contrast, zero generic AI-slop clip art.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Graphic design for print & apparel: flat jersey artwork, shirt graphics, high-impact tarps, print typography, print color palettes, portrait cutouts, seamless patterns, approval mockups, Canva/AI print export, and event themes.

- **Built for:** apparel & print graphic designers crafting eye-catching flat jersey layouts, shirt graphics, tarpaulins, seamless lanyard patterns, and Canva/Illustrator print files.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-jersey-art` | Full-Sublimation Jersey Graphic Design & Flat Panel Layout | Designs sharp athletic graphics (geometric shards, tribal motifs, gradients, pinstripes, side panels) as flat 2D front/back/sleeve templates ready to sublimate. |
| `faber-shirt-art` | Streetwear, Reunion, Org & Church T-Shirt Graphic Composition | Composes balanced flat 2D front/back T-shirt graphics (typography-led, vintage distressed, pocket+back duo, halftone knockouts) ready for DTF or screen print. |
| `faber-tarp-design` | High-Impact Tarpaulin & Streamer Graphic Layout | Builds 3-second roadside-readable tarpaulins (grand openings, promos, birthdays, barangay notices) with crisp hierarchy and zero visual chaos. |
| `faber-print-type` | Print-Safe Typography Pairings & Minimum Readable Sizes | Matches crisp font pairings and exact minimum point sizes across billboards, flyers, invitations, PVC IDs, and 20 mm ID laces. |
| `faber-print-color` | High-Contrast Print Color Palettes (Sublimation, DTF & CMYK) | Curates print-tested palettes (vibrant sublimation sports, dark-shirt ink pop, formal ivory/navy/gold, festive events) that print true instead of muddy. |
| `faber-photo-cutout` | Clean Portrait Cutout, Retouch & Blending Guide for Print | Turns phone portraits into clean, sharp cutouts for birthday tarps, PVC IDs, graduation banners, and memorial boards with zero jagged halos. |
| `faber-pattern-tile` | Seamless Repeating Patterns for Lanyards, Sleeves & Gift Wrap | Constructs flat tileable 2D vector patterns (geometric, floral, tribal, monogram, festive) that repeat invisibly across ID laces, jersey sleeves, and packaging. |
| `faber-mockup-pack` | Client Approval Mockup + Flat Print-Art Dual Workflow | Shows how to present a realistic preview mockup to win client approval WHILE keeping the clean flat 2D print-ready master file separate and intact. |
| `faber-canva-print` | Print-Ready Export Settings for Canva, Illustrator, Photoshop & CorelDRAW | Gives exact click-by-click export settings (`PDF Print`, `CMYK`, bleed, crop marks, flatten, embed/outline fonts) so files print cleanly at any shop. |
| `faber-event-theme` | Cohesive Celebration Visual Theme Board & Asset Spec | Creates a complete visual kit (3-color palette, 2 fonts, motif set, and exact flat print list) so invites, backdrops, shirts, mugs, and tags all match effortlessly. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-merch-design` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Merch Design task do you need?
1. `faber-jersey-art` — Full-Sublimation Jersey Graphic Design & Flat Panel Layout
2. `faber-shirt-art` — Streetwear, Reunion, Org & Church T-Shirt Graphic Composition
3. `faber-tarp-design` — High-Impact Tarpaulin & Streamer Graphic Layout
4. `faber-print-type` — Print-Safe Typography Pairings & Minimum Readable Sizes
5. `faber-print-color` — High-Contrast Print Color Palettes (Sublimation, DTF & CMYK)
6. `faber-photo-cutout` — Clean Portrait Cutout, Retouch & Blending Guide for Print
7. `faber-pattern-tile` — Seamless Repeating Patterns for Lanyards, Sleeves & Gift Wrap
8. `faber-mockup-pack` — Client Approval Mockup + Flat Print-Art Dual Workflow
9. `faber-canva-print` — Print-Ready Export Settings for Canva, Illustrator, Photoshop & CorelDRAW
10. `faber-event-theme` — Cohesive Celebration Visual Theme Board & Asset Spec
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-merch-design` — *"Help me choose the right Faber Merch Design skill. Ask me quick interactive questions first."*
- `/faber-jersey-art` — *"Run full-sublimation jersey graphic design & flat panel layout with real verified baselines."*
- `/faber-event-theme` — *"Walk me through cohesive celebration visual theme board & asset spec step by step."*

## Flat Print-Ready Artwork & Saveable Template Mandate (CRITICAL)
- **ALWAYS deliver a FLAT 2D print-ready design or saveable template FIRST — NEVER a 3D mockup only!**
  - When generating a logo, official seal, barangay emblem, jersey panel, shirt graphic, PVC ID, ID lace strip, mug wrap, tarpaulin, invitation, certificate, calendar, or souvenir layout:
    1. Output a **clean, flat 2D vector SVG** (proper `viewBox` matching exact print aspect ratio, crisp paths, transparent or solid print background, **ZERO perspective tilt, ZERO 3D wrinkles/shadows/tabletops/hands**) OR a **flat 1:1 printable template/spec** with exact millimeter/inch dimensions, bleed (`3 mm` standard), and safe-zone guides so the user can **save it directly and send it straight to print** (Canva, Illustrator, CorelDRAW, Photoshop, DTF, Sublimation, or local print shop).
    2. If generating an AI image prompt, explicitly enforce **`flat 2D vector design, straight-on orthographic view, print-ready graphic isolated on clean flat background, NO mockup, NO 3D perspective, NO shadows, NO fabric wrinkles, NO hands/table`** so the resulting image is directly usable for printing.
    3. Only show a 3D/lifestyle mockup **in addition** to the flat artwork if the user explicitly asks for a preview — NEVER replace the flat artwork with a mockup.

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
