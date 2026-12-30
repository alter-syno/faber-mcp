---
name: faber-logo-seal
description: Entry point and router for Faber Logo & Seal (10 specialist skills) — All types of logos & official seals: barangay/LGU/school seals, formal corporate crests, wordmarks/monograms, sports/esports mascots, vintage stamps, logo grids, vector exports, print color sheets, briefs, and audits.
---

# Faber Logo & Seal Router (`faber-logo-seal`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Flat 2D vector SVG artwork FIRST (zero 3D mockups/tilts/shadows unless requested!), 1-color scalability (16px to 3m tarp), heraldic/NHCP compliance checks (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
All types of logos & official seals: barangay/LGU/school seals, formal corporate crests, wordmarks/monograms, sports/esports mascots, vintage stamps, logo grids, vector exports, print color sheets, briefs, and audits.

- **Built for:** graphic designers, barangays/LGUs, schools, churches, sports teams, and businesses designing official seals, formal crests, wordmarks, esports logos, and print-ready vector brand marks.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-seal-civic` | Official Barangay, LGU, School & Organization Circular Seal Design | Designs balanced, authoritative circular seals (outer text ring, laurel/gear/sun/shield/local landmarks, motto ribbon) delivered as a clean flat 2D vector SVG. |
| `faber-formal-logo` | Formal Corporate, Law, Medical, Church & Institution Crest Logo | Crafts dignified shields, monograms, and heritage emblems with refined serif typography and timeless restraint — delivered flat and saveable. |
| `faber-wordmark` | Clean Typographic Wordmarks, Lettermarks & Custom Monograms | Creates sharp, distinctive text-led logos and intertwined 2–3 letter monograms with optical kerning and clean negative space. |
| `faber-esports-logo` | Bold Sports Team, Jersey & Esports Mascot Logo Design | Designs high-impact team emblems (basketball, volleyball, gaming) with thick outer keylines, bold angled typography, and 2–3 screen/sublimation-ready colors. |
| `faber-badge-stamp` | Vintage Circular Badges, Bakery/Coffee Stamps & Wax-Seal Marks | Creates charming circular/shield stamps for cafes, bakeries, barbershops, craft makers, and rubber stamps with crisp 1-color vector contrast. |
| `faber-logo-grid` | Geometric Logo Construction Grid, Clear-Space & Min-Size Spec | Refines rough logo concepts with clean geometric proportions, exact `X`-height clear-space rules, and minimum print/digital sizes. |
| `faber-logo-vector` | Complete Print-Ready Logo Export Pack (SVG, PDF, PNG, B&W) | Produces the exact folder of flat master files every print shop, embroiderer, and web developer needs so clients never send blurry screenshots again. |
| `faber-logo-color` | Print-Safe Logo Color Sheet (HEX / RGB / CMYK / Dark-Light Lockups) | Maps brand colors cleanly across screen (`HEX`/`RGB`) and print (`CMYK` + Pantone ref `[VERIFY]`) with dark-shirt and light-shirt contrast rules. |
| `faber-logo-brief` | Structured Client Logo Discovery Brief (Zero Endless Revisions) | Captures exact business context, mandatory symbols, style direction, color likes/vetoes, and print uses BEFORE sketching Draft 1. |
| `faber-logo-audit` | Logo Print, Embroidery & Small-Scale Stress-Test Audit | Evaluates an existing or draft logo across 6 real-world torture tests (16px favicon, 2 cm embroidery, B&W photocopy, dark shirt, inverted, trademark check). |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-logo-seal` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Logo & Seal task do you need?
1. `faber-seal-civic` — Official Barangay, LGU, School & Organization Circular Seal Design
2. `faber-formal-logo` — Formal Corporate, Law, Medical, Church & Institution Crest Logo
3. `faber-wordmark` — Clean Typographic Wordmarks, Lettermarks & Custom Monograms
4. `faber-esports-logo` — Bold Sports Team, Jersey & Esports Mascot Logo Design
5. `faber-badge-stamp` — Vintage Circular Badges, Bakery/Coffee Stamps & Wax-Seal Marks
6. `faber-logo-grid` — Geometric Logo Construction Grid, Clear-Space & Min-Size Spec
7. `faber-logo-vector` — Complete Print-Ready Logo Export Pack (SVG, PDF, PNG, B&W)
8. `faber-logo-color` — Print-Safe Logo Color Sheet (HEX / RGB / CMYK / Dark-Light Lockups)
9. `faber-logo-brief` — Structured Client Logo Discovery Brief (Zero Endless Revisions)
10. `faber-logo-audit` — Logo Print, Embroidery & Small-Scale Stress-Test Audit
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
- `/faber-logo-seal` — *"Help me choose the right Faber Logo & Seal skill. Ask me quick interactive questions first."*
- `/faber-seal-civic` — *"Run official barangay, lgu, school & organization circular seal design with real verified baselines."*
- `/faber-logo-audit` — *"Walk me through logo print, embroidery & small-scale stress-test audit step by step."*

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
