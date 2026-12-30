# Faber Print Shop (`faber-print-shop`)

> **Creative & Media Suite · 11 Skills** (1 router + 10 specialists)
> Printing shop ops & prepress: CMYK bleed/DPI prep, tarpaulins & signage, die-cut stickers, job costing, GSM paper stocks, business cards, approval proofs, packaging labels, print QA, and rush tickets.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-print-shop`](./skills/faber-print-shop/SKILL.md) | Faber Print Shop Router | Entry point that routes to the matching specialist skill |
| [`faber-cmyk-prep`](./skills/faber-cmyk-prep/SKILL.md) | Prepress Bleed, Safe-Zone, 300 DPI & CMYK Flightcheck | Audits and prepares flat print-ready files (3 mm bleed, 5 mm safe margin, 300 DPI, CMYK, outlined fonts) before sending to any commercial press. |
| [`faber-tarp-sign`](./skills/faber-tarp-sign/SKILL.md) | Tarpaulin, Banner, X-Standee & Signage Print Specs | Calculates exact large-format dimensions, eyelet/grommet safe margins, hem fold-overs, and optimal viewing-distance DPI. |
| [`faber-sticker-cut`](./skills/faber-sticker-cut/SKILL.md) | Die-Cut, Kiss-Cut, Waterproof Vinyl & Sticker-Sheet Setup | Builds crisp vector cut-contour paths, white-ink underbases, bleed extensions, and optimal sheet nesting for vinyl stickers. |
| [`faber-print-quote`](./skills/faber-print-quote/SKILL.md) | Accurate Print-Job Costing, Spoilage & Bulk-Tier Calculator | Computes true per-piece print pricing including paper/vinyl/ink, machine amortization, 8–15% spoilage/reprints, labor, and rush surcharges. |
| [`faber-paper-stock`](./skills/faber-paper-stock/SKILL.md) | GSM Paper Weight, Coating & Fold Selector | Matches exact GSM weights (`80–350 gsm`), C2S/matte/textured stock, lamination, and crease scoring to flyers, calling cards, menus, and brochures. |
| [`faber-biz-card`](./skills/faber-biz-card/SKILL.md) | Crisp Business Card, Calling Card & Loyalty Card Template | Designs scannable `90×54 mm` / `3.5×2 in` flat print-ready cards with readable minimum font sizes (`≥7–8pt`), clean QR codes, and back-side utility. |
| [`faber-print-proof`](./skills/faber-print-proof/SKILL.md) | Zero-Dispute Customer Pre-Production Approval Proof Sheet | Generates a structured approval proof sheet locking exact spelling, dates, dimensions, quantities, colors, and sign-off before pressing Print. |
| [`faber-box-label`](./skills/faber-box-label/SKILL.md) | Product Packaging Die-Line, Pouch & Barcode Label Prep | Sets up accurate folding-box die-lines, bottle/pouch wrap measurements, GS1/EAN barcode quiet zones, and required label panels. |
| [`faber-print-qa`](./skills/faber-print-qa/SKILL.md) | Print-Shop Defect Troubleshooting (Banding, Color & Cuts) | Diagnoses horizontal banding, dull/muddy CMYK reds, ink smudging, ghosting, and shifted guillotine cuts with fast step-by-step fixes. |
| [`faber-rush-order`](./skills/faber-rush-order/SKILL.md) | Print-Shop Job Ticket, Queue & Delivery Handoff System | Standardizes daily job tickets (`Job #`, specs, proof status, press stage, balance due) so busy shops never mix up or miss rush orders. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-print-shop`)
- **Local Installer:** Select `faber-print-shop` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
