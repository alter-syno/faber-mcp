---
name: faber-print-shop
description: Entry point and router for Faber Print Shop (10 specialist skills) — Printing shop ops & prepress: CMYK bleed/DPI prep, tarpaulins & signage, die-cut stickers, job costing, GSM paper stocks, business cards, approval proofs, packaging labels, print QA, and rush tickets.
---

# Faber Print Shop Router (`faber-print-shop`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** 3 mm standard bleed, 300 DPI for handheld print, CMYK color discipline, flat saveable print-ready templates (NEVER mockup-only), verified live material pricing (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Printing shop ops & prepress: CMYK bleed/DPI prep, tarpaulins & signage, die-cut stickers, job costing, GSM paper stocks, business cards, approval proofs, packaging labels, print QA, and rush tickets.

- **Built for:** printing-shop owners, graphic operators, and small-business buyers preparing error-free CMYK prepress files, tarpaulins, stickers, cards, and packaging.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-cmyk-prep` | Prepress Bleed, Safe-Zone, 300 DPI & CMYK Flightcheck | Audits and prepares flat print-ready files (3 mm bleed, 5 mm safe margin, 300 DPI, CMYK, outlined fonts) before sending to any commercial press. |
| `faber-tarp-sign` | Tarpaulin, Banner, X-Standee & Signage Print Specs | Calculates exact large-format dimensions, eyelet/grommet safe margins, hem fold-overs, and optimal viewing-distance DPI. |
| `faber-sticker-cut` | Die-Cut, Kiss-Cut, Waterproof Vinyl & Sticker-Sheet Setup | Builds crisp vector cut-contour paths, white-ink underbases, bleed extensions, and optimal sheet nesting for vinyl stickers. |
| `faber-print-quote` | Accurate Print-Job Costing, Spoilage & Bulk-Tier Calculator | Computes true per-piece print pricing including paper/vinyl/ink, machine amortization, 8–15% spoilage/reprints, labor, and rush surcharges. |
| `faber-paper-stock` | GSM Paper Weight, Coating & Fold Selector | Matches exact GSM weights (`80–350 gsm`), C2S/matte/textured stock, lamination, and crease scoring to flyers, calling cards, menus, and brochures. |
| `faber-biz-card` | Crisp Business Card, Calling Card & Loyalty Card Template | Designs scannable `90×54 mm` / `3.5×2 in` flat print-ready cards with readable minimum font sizes (`≥7–8pt`), clean QR codes, and back-side utility. |
| `faber-print-proof` | Zero-Dispute Customer Pre-Production Approval Proof Sheet | Generates a structured approval proof sheet locking exact spelling, dates, dimensions, quantities, colors, and sign-off before pressing Print. |
| `faber-box-label` | Product Packaging Die-Line, Pouch & Barcode Label Prep | Sets up accurate folding-box die-lines, bottle/pouch wrap measurements, GS1/EAN barcode quiet zones, and required label panels. |
| `faber-print-qa` | Print-Shop Defect Troubleshooting (Banding, Color & Cuts) | Diagnoses horizontal banding, dull/muddy CMYK reds, ink smudging, ghosting, and shifted guillotine cuts with fast step-by-step fixes. |
| `faber-rush-order` | Print-Shop Job Ticket, Queue & Delivery Handoff System | Standardizes daily job tickets (`Job #`, specs, proof status, press stage, balance due) so busy shops never mix up or miss rush orders. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-print-shop` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Print Shop task do you need?
1. `faber-cmyk-prep` — Prepress Bleed, Safe-Zone, 300 DPI & CMYK Flightcheck
2. `faber-tarp-sign` — Tarpaulin, Banner, X-Standee & Signage Print Specs
3. `faber-sticker-cut` — Die-Cut, Kiss-Cut, Waterproof Vinyl & Sticker-Sheet Setup
4. `faber-print-quote` — Accurate Print-Job Costing, Spoilage & Bulk-Tier Calculator
5. `faber-paper-stock` — GSM Paper Weight, Coating & Fold Selector
6. `faber-biz-card` — Crisp Business Card, Calling Card & Loyalty Card Template
7. `faber-print-proof` — Zero-Dispute Customer Pre-Production Approval Proof Sheet
8. `faber-box-label` — Product Packaging Die-Line, Pouch & Barcode Label Prep
9. `faber-print-qa` — Print-Shop Defect Troubleshooting (Banding, Color & Cuts)
10. `faber-rush-order` — Print-Shop Job Ticket, Queue & Delivery Handoff System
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
- `/faber-print-shop` — *"Help me choose the right Faber Print Shop skill. Ask me quick interactive questions first."*
- `/faber-cmyk-prep` — *"Run prepress bleed, safe-zone, 300 dpi & cmyk flightcheck with real verified baselines."*
- `/faber-rush-order` — *"Walk me through print-shop job ticket, queue & delivery handoff system step by step."*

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
