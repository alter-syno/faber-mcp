---
name: faber-photo
description: Entry point and router for Faber Photo (10 specialist skills) — Photography & lighting craft: exposure triangle, portrait lighting, DIY product shoots, phone photography, color grading, lens selection, composition, RAW workflow, event shoots, and print prep.
---

# Faber Photo Router (`faber-photo`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Real exposure math (stops, reciprocal shutter rule, inverse-square law), sRGB vs CMYK/300 DPI print specs, zero gear-snobbery.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Photography & lighting craft: exposure triangle, portrait lighting, DIY product shoots, phone photography, color grading, lens selection, composition, RAW workflow, event shoots, and print prep.

- **Built for:** photographers, online sellers, and smartphone shooters mastering exposure, lighting, product shoots, color grading, and print prep.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-exposure-tri` | Exposure Triangle & Real-World Camera Settings Guide | Translates Aperture, Shutter Speed, and ISO into exact starting settings for motion, portraits, low light, and bright sun. |
| `faber-portrait-light` | Natural Window & 1-Light Portrait Lighting Guide | Shows exact subject-to-window angles, catchlights, fill reflectors, and softbox distance for flattering portraits on any budget. |
| `faber-product-shoot` | Clean DIY E-Commerce & Food Product Photography Setup | Builds crisp, high-trust product photos using 1 window, white poster board, diffusers, and consistent angles for Shopee/Shopify/Instagram. |
| `faber-phone-photo` | Pro-Level Smartphone Photography Without Extra Gear | Unlocks 5 immediate phone-camera habits (lens wipe, AE/AF exposure pull, 2×/3× optical lens, grid, ProRAW) for noticeably sharper shots. |
| `faber-color-grade` | Consistent Photo Editing & Color-Grading Workflow | Establishes an ordered Lightroom/Darktable/Capture One edit sequence (WB → Exposure → Tone → HSL → Sharpen) with natural skin tones. |
| `faber-lens-pick` | Practical Camera Lens Buying Guide (Zero GAS) | Matches focal length, aperture, weight, and crop-factor equivalence to what you actually shoot so you stop buying dust-collecting lenses. |
| `faber-comp-rules` | Strong Composition, Leading Lines & Visual Storytelling | Teaches actionable framing checks (clean edges, background scan, foreground depth, eye-line space) that elevate photos before pressing the shutter. |
| `faber-raw-workflow` | Fast Photo Culling, Naming & 3-2-1 Backup Workflow | Turns 1,500-photo shoot dumps into a fast 30-minute cull, clean folder schema, and zero-loss backup routine. |
| `faber-event-shoot` | Event & Wedding Coverage Shot List & Backup Prep | Prepares dual-card camera prep, bounce-flash settings, must-have moment shot lists, and fast client delivery for live events. |
| `faber-print-prep` | Sharp Print Preparation: DPI, Aspect Ratios & Color Proofing | Prepares digital photos for crisp wall prints, photobooks, and posters without accidental head-cropping or muddy dark prints. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-photo` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Photo task do you need?
1. `faber-exposure-tri` — Exposure Triangle & Real-World Camera Settings Guide
2. `faber-portrait-light` — Natural Window & 1-Light Portrait Lighting Guide
3. `faber-product-shoot` — Clean DIY E-Commerce & Food Product Photography Setup
4. `faber-phone-photo` — Pro-Level Smartphone Photography Without Extra Gear
5. `faber-color-grade` — Consistent Photo Editing & Color-Grading Workflow
6. `faber-lens-pick` — Practical Camera Lens Buying Guide (Zero GAS)
7. `faber-comp-rules` — Strong Composition, Leading Lines & Visual Storytelling
8. `faber-raw-workflow` — Fast Photo Culling, Naming & 3-2-1 Backup Workflow
9. `faber-event-shoot` — Event & Wedding Coverage Shot List & Backup Prep
10. `faber-print-prep` — Sharp Print Preparation: DPI, Aspect Ratios & Color Proofing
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
- `/faber-photo` — *"Help me choose the right Faber Photo skill. Ask me quick interactive questions first."*
- `/faber-exposure-tri` — *"Run exposure triangle & real-world camera settings guide with real verified baselines."*
- `/faber-print-prep` — *"Walk me through sharp print preparation: dpi, aspect ratios & color proofing step by step."*

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
