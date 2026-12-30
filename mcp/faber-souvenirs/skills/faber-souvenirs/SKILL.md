---
name: faber-souvenirs
description: Entry point and router for Faber Souvenirs (10 specialist skills) — Calendars, plaques & event giveaways: wall calendars, desk/pocket calendars, planners/notebooks, hand fans & umbrellas, keychains/magnets/pins, acrylic plaques & trophies, eco-pouches, sticker packs, budget mixes, and packaging inserts.
---

# Faber Souvenirs Router (`faber-souvenirs`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Flat 2D print-ready templates/SVGs FIRST (NEVER mockup-only!), exact wire-O/binding/bleed tolerances, verify live calendar holidays (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Calendars, plaques & event giveaways: wall calendars, desk/pocket calendars, planners/notebooks, hand fans & umbrellas, keychains/magnets/pins, acrylic plaques & trophies, eco-pouches, sticker packs, budget mixes, and packaging inserts.

- **Built for:** printing shops, corporate buyers, political/community orgs, and families designing and ordering custom calendars, planners, fans, umbrellas, keychains, plaques, and giveaways.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-cal-wall` | Commercial & Photo Wall Calendar Flat Print Template | Designs crisp 12-page, 6-page, or single-sheet poster wall calendars with accurate date grids, local holidays (`[VERIFY]`), spiral/tin-slide clearance, and sponsor footers. |
| `faber-cal-desk` | Tent Desk Calendar & Pocket Calendar Flat Print Spec | Sets up exact tent-stand desk calendars (`A5` landscape / `210×150 mm`) and wallet-sized pocket calendars (`85×54 mm`) with wire-O clearance and crisp mini grids. |
| `faber-planner-nb` | Custom Branded Notebooks, Journals & Planners Print Spec | Calculates cover wrap bleed, spine width by page count & GSM, inner lined/dotted/weekly page masters, and binding style (wire-O vs perfect-bound). |
| `faber-fan-umbrella` | Personalized Hand Fans (Pamaypay) & Printed Umbrellas Spec | Prepares curved-edge hand-fan die-lines (`17×17 cm` / round) and umbrella triangular panel print zones with bleed and seam safety. |
| `faber-keychain-mag` | Acrylic Keychains, Ref Magnets, Button Pins & Bag Tags Spec | Sets exact cut-lines, button-pin wrap-around bleed (`+10–12 mm`!), and magnet/keychain safe zones so zero designs get clipped. |
| `faber-plaque-troph` | Glass / Acrylic Plaques, Wood Awards & Medal Layout Spec | Designs balanced, formal recognition plaques and medals with high-contrast laser/UV engraving zones and error-free citation wording. |
| `faber-eco-pouch` | Katsa Drawstring Pouches, Foldable Eco-Bags & Pen Sets | Sizes printable zones on small drawstring pouches (`10×15 cm`), foldable nylon eco-bags, and ballpens with crisp minimal branding. |
| `faber-sticker-pack` | Event Souvenir Sticker Sheets & Waterproof Tumbler Decals | Designs cohesive 6–10 sticker kiss-cut sheets (`A6`/`A5`) and waterproof laminated vinyl decals people actually stick on laptops and tumblers. |
| `faber-giveaway-mix` | Budget-Matched Event Souvenir & Giveaway Recommender | Matches practical, high-keep-rate souvenirs (calendars, mugs, totes, fans, keychains, magnets, pens, pouches) to your exact headcount and per-piece budget. |
| `faber-pack-insert` | Premium Backing Cards, Belly Bands & Thank-You Sleeves | Turns affordable keychains, pins, mugs, magnets, and pouches into boutique-looking gifts with flat printable backing cards and sleeves. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-souvenirs` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Souvenirs task do you need?
1. `faber-cal-wall` — Commercial & Photo Wall Calendar Flat Print Template
2. `faber-cal-desk` — Tent Desk Calendar & Pocket Calendar Flat Print Spec
3. `faber-planner-nb` — Custom Branded Notebooks, Journals & Planners Print Spec
4. `faber-fan-umbrella` — Personalized Hand Fans (Pamaypay) & Printed Umbrellas Spec
5. `faber-keychain-mag` — Acrylic Keychains, Ref Magnets, Button Pins & Bag Tags Spec
6. `faber-plaque-troph` — Glass / Acrylic Plaques, Wood Awards & Medal Layout Spec
7. `faber-eco-pouch` — Katsa Drawstring Pouches, Foldable Eco-Bags & Pen Sets
8. `faber-sticker-pack` — Event Souvenir Sticker Sheets & Waterproof Tumbler Decals
9. `faber-giveaway-mix` — Budget-Matched Event Souvenir & Giveaway Recommender
10. `faber-pack-insert` — Premium Backing Cards, Belly Bands & Thank-You Sleeves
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
- `/faber-souvenirs` — *"Help me choose the right Faber Souvenirs skill. Ask me quick interactive questions first."*
- `/faber-cal-wall` — *"Run commercial & photo wall calendar flat print template with real verified baselines."*
- `/faber-pack-insert` — *"Walk me through premium backing cards, belly bands & thank-you sleeves step by step."*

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
