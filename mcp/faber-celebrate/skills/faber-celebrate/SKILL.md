---
name: faber-celebrate
description: Entry point and router for Faber Celebrate (10 specialist skills) — Celebrations & event printables: invitations, party backdrops, matching loot/topper suites, certificates & awards, 18th debuts, baptisms/christenings, fiesta/reunion merch, memorials, gift wraps, and budgets.
---

# Faber Celebrate Router (`faber-celebrate`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact print-ready flat 2D templates (NEVER mockup-only), respectful etiquette wording, realistic per-guest print/souvenir math.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Celebrations & event printables: invitations, party backdrops, matching loot/topper suites, certificates & awards, 18th debuts, baptisms/christenings, fiesta/reunion merch, memorials, gift wraps, and budgets.

- **Built for:** families, event hosts, schools, barangays, and printing shops creating cohesive invitations, backdrops, certificates, debuts, baptisms, fiestas, and memorials.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-invite-card` | Print & Digital Celebration Invitation Wording & Flat Layout | Writes warm, mistake-free invitation wording and builds flat `5×7 in` / `A6` print + mobile-share templates for birthdays, debuts, baptisms, and graduations. |
| `faber-backdrop-des` | Party Backdrop, Stage Tarp & Photo-Booth Arch Design Spec | Sizes stage tarps and photo walls (`6×8 ft`, `8×10 ft`) with standing-head height clearance so guests don't block the honoree's name in every photo! |
| `faber-party-print` | Matching Celebration Print Suite (Toppers, Labels & Loot Bags) | Creates a cohesive set of flat print-ready party printables (water-bottle labels, cupcake toppers, loot-bag toppers, table tents, thank-you tags) on A4/A3 sheets. |
| `faber-cert-award` | Formal Graduation, Seminar & Sports Certificate & Award Layout | Builds dignified, balanced landscape `A4`/`Letter` certificates and award plaques with crisp typography, seal placement, and signature lines. |
| `faber-debut-plan` | 18th Birthday / Milestone Celebration Program & Print Checklist | Organizes the 18 Roses / 18 Candles / 18 Treasures / 18 Blue Bills rosters, program flow, and complete print/souvenir checklist cleanly. |
| `faber-baptism-kit` | Christening / Dedication Godparent Invites & Souvenir Kit | Prepares warm Ninong/Ninang (godparent) invitation cards, souvenir tags, candle/towel labels, and reception print checklist. |
| `faber-fiesta-merch` | Barangay Fiesta, Family Reunion & Fun-Run Merch Pack | Coordinates group T-shirts (color-coded by clan/team), street streamers, stage tarps, race bibs, and committee ID passes on a tight budget. |
| `faber-memorial-pr` | Respectful Memorial Program, Tribute Tarp & Prayer Card Layout | Creates dignified, calm memorial programs, `4×6` prayer/remembrance cards, photo-collage boards, and tribute tarpaulins with zero clutter. |
| `faber-gift-wrap` | Custom Gift-Box Inserts, Belly Bands & Greeting Cards | Elevates holiday hampers, corporate boxes, and personal gifts with flat printable greeting cards, ribbon/box belly bands, and custom tissue stickers. |
| `faber-celeb-budget` | Celebration Print, Souvenir & Decor Budget Calculator | Breaks total celebration print/merch spend into exact per-guest costs with a 10% extra-piece buffer so nothing runs short or blows the budget. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-celebrate` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Celebrate task do you need?
1. `faber-invite-card` — Print & Digital Celebration Invitation Wording & Flat Layout
2. `faber-backdrop-des` — Party Backdrop, Stage Tarp & Photo-Booth Arch Design Spec
3. `faber-party-print` — Matching Celebration Print Suite (Toppers, Labels & Loot Bags)
4. `faber-cert-award` — Formal Graduation, Seminar & Sports Certificate & Award Layout
5. `faber-debut-plan` — 18th Birthday / Milestone Celebration Program & Print Checklist
6. `faber-baptism-kit` — Christening / Dedication Godparent Invites & Souvenir Kit
7. `faber-fiesta-merch` — Barangay Fiesta, Family Reunion & Fun-Run Merch Pack
8. `faber-memorial-pr` — Respectful Memorial Program, Tribute Tarp & Prayer Card Layout
9. `faber-gift-wrap` — Custom Gift-Box Inserts, Belly Bands & Greeting Cards
10. `faber-celeb-budget` — Celebration Print, Souvenir & Decor Budget Calculator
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
- `/faber-celebrate` — *"Help me choose the right Faber Celebrate skill. Ask me quick interactive questions first."*
- `/faber-invite-card` — *"Run print & digital celebration invitation wording & flat layout with real verified baselines."*
- `/faber-celeb-budget` — *"Walk me through celebration print, souvenir & decor budget calculator step by step."*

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
