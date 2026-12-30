---
name: faber-style
description: Entry point and router for Faber Style (10 specialist skills) — Practical wardrobe & care: capsule wardrobes, dress-code decoding, ISO fabric care, shoe care, closet edits, carry-on packing, color matching, tailoring checks, weather layering, and uniform prep.
---

# Faber Style Router (`faber-style`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** ISO 3758 textile care symbols, capsule-wardrobe interchangeability math, fabric thermal/moisture properties, practical tailoring feasibility.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Practical wardrobe & care: capsule wardrobes, dress-code decoding, ISO fabric care, shoe care, closet edits, carry-on packing, color matching, tailoring checks, weather layering, and uniform prep.

- **Built for:** everyday people wanting stress-free outfits, dress-code clarity, proper clothing/shoe care, and compact travel packing.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-capsule-wardrobe` | Mix-and-Match Minimal Capsule Wardrobe Builder | Builds a tight, high-rotation wardrobe from pieces you already own plus only the exact missing gaps. |
| `faber-outfit-event` | Event Dress-Code Decoder & Outfit Planner | Decodes confusing dress codes (smart casual, cocktail, business formal, Filipiniana, outdoor wedding) into concrete outfits. |
| `faber-fabric-care` | ISO Textile Care Symbol Decoder & Garment Longevity Guide | Explains wash temps, drying, ironing, and storage for cotton, linen, wool, silk, denim, and activewear so clothes stop shrinking or pilling. |
| `faber-shoe-care` | Leather, Suede, Canvas & Sneaker Care Guide | Gives material-safe cleaning, waterproofing, crease control, and odor-removal steps without ruining finishes. |
| `faber-closet-audit` | 1-Hour Keep / Tailor / Donate Closet Edit | Guides a fast, guilt-free closet reset so every hanger holds something that actually fits and gets worn. |
| `faber-pack-capsule` | Carry-On Outfit Packing Matrix (Zero Wasted Space) | Plans an exact day-by-day outfit matrix and rolling/cube packing list that fits a single carry-on or backpack. |
| `faber-color-match` | Practical Outfit Color-Pairing & Contrast Guide | Builds reliable color combinations (neutrals, monochrome, accent pops, shoe/belt matching) for any skin undertone or wardrobe. |
| `faber-tailor-fit` | Tailor-vs-Return Fit Diagnostic Guide | Tells you which garment fit issues are cheap/easy to tailor and which ones mean you should return the piece immediately. |
| `faber-weather-dress` | Rain, Typhoon, Cold-AC & Winter Layering Planner | Matches base, mid, and outer layers to real temperature swings, humidity, rain, or freezing indoor offices. |
| `faber-uniform-prep` | Weekly School & Work Uniform Rotation & Stain System | Streamlines washing, collar/cuff whitening, fast ironing, and 5-day rotation so uniforms stay crisp all week. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-style` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Style task do you need?
1. `faber-capsule-wardrobe` — Mix-and-Match Minimal Capsule Wardrobe Builder
2. `faber-outfit-event` — Event Dress-Code Decoder & Outfit Planner
3. `faber-fabric-care` — ISO Textile Care Symbol Decoder & Garment Longevity Guide
4. `faber-shoe-care` — Leather, Suede, Canvas & Sneaker Care Guide
5. `faber-closet-audit` — 1-Hour Keep / Tailor / Donate Closet Edit
6. `faber-pack-capsule` — Carry-On Outfit Packing Matrix (Zero Wasted Space)
7. `faber-color-match` — Practical Outfit Color-Pairing & Contrast Guide
8. `faber-tailor-fit` — Tailor-vs-Return Fit Diagnostic Guide
9. `faber-weather-dress` — Rain, Typhoon, Cold-AC & Winter Layering Planner
10. `faber-uniform-prep` — Weekly School & Work Uniform Rotation & Stain System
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
- `/faber-style` — *"Help me choose the right Faber Style skill. Ask me quick interactive questions first."*
- `/faber-capsule-wardrobe` — *"Run mix-and-match minimal capsule wardrobe builder with real verified baselines."*
- `/faber-uniform-prep` — *"Walk me through weekly school & work uniform rotation & stain system step by step."*

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
