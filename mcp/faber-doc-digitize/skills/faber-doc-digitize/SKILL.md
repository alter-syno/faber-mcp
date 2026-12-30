---
name: faber-doc-digitize
description: "Physical paper-to-digital document & signature digitization: dewarp/flatten phone scans, transparent signature extraction, faithful Word/PDF retyping, handwriting OCR, table scanning, fillable forms, stamps & ID scan sheets."
---

# Faber Doc Digitize (`faber-doc-digitize`)

> **Suite Router · 11 Skills** (1 router + 10 specialist skills)
> Physical paper-to-digital digitization, crisp transparent signatures, high-resolution non-pixelated 300-600 DPI / vector output, verified ISO 216 & PDF/A specs, and strict anti-forgery integrity.

## 1. Purpose & Routing Scope
Use `faber-doc-digitize` when the user wants to **turn a photographed physical paper document or handwritten signature into a crisp, flat, editable digital copy**, or needs **document redaction, watermarks, portal compression, templates, mail-merge, translation, Bates numbering, flightcheck, or PDF/A archiving**.

Route immediately to the matching specialist skill below — never guess specs or fabricate document text:

| Skill | Title | Best For |
| :--- | :--- | :--- |
| `faber-paper-flatten` | Physical Document Dewarp, Shadow Removal & Flat 300 DPI Scan | Turns angled phone photos of physical paper documents into flat, shadow-free, non-pixelated 300 DPI A4/Letter scanner-grade digital copies. |
| `faber-sig-extract` | Handwritten Signature to Transparent PNG & Vector SVG | Extracts the user's own handwritten pen signature from white or lined paper into a razor-sharp, non-pixelated transparent PNG (600 DPI) and clean vector SVG. |
| `faber-doc-retype` | Physical Document to Faithful Editable Digital Replica | Converts photographed physical letters, certificates, memos, or forms into clean, editable Word (.docx), Markdown, HTML, or PDF replicas preserving exact layout and wording. |
| `faber-handwrite-ocr` | Handwritten Notes, Whiteboards & Paper Forms Transcription | Transcribes messy handwritten notebooks, meeting whiteboards, and filled paper forms into clean, structured digital text with explicit uncertainty markers. |
| `faber-table-scan` | Photographed Paper Tables & Ledgers to Clean CSV / Excel | Extracts photographed printed or handwritten tables, ledgers, attendance sheets, and gradebooks into verified CSV, Excel-ready, and Markdown tables with math cross-checks. |
| `faber-form-digitize` | Paper Form to Clean Fillable Digital HTML / PDF Form | Turns a photographed blank or sample paper form into a clean, print-ready fillable digital HTML/PDF/Word form preserving every field, checkbox, and signature block. |
| `faber-stamp-clean` | Letterhead, Dry Seal & Rubber Stamp Scan Preservation | Cleanly preserves and sharpens legitimate letterheads, dry seals, and wet rubber stamps on your own scanned documents without smearing or erasing underlying text. |
| `faber-id-scan-prep` | Front & Back Physical ID Scan Sheet & Safety Watermark | Aligns, dewarps, and combines front-and-back photos of a physical ID onto one crisp printable A4/Letter sheet with optional purpose/date security watermark. |
| `faber-book-deskew` | Curved Book Page, Gutter Shadow & Spread Cleanup | Flattens curved book spines, removes dark center gutter shadows, and splits double-page phone photos into crisp, non-pixelated single pages. |
| `faber-doc-compare` | Physical Printed/Signed Document vs Digital Draft Diff | Compares a photographed physical printed or signed copy against a digital draft to catch missing paragraphs, altered figures, or handwritten margin edits. |

## 2. Mandatory Interactive Ask-First Gate
Before generating layouts, extraction scripts, or document replicas, **STOP and ask** any missing key inputs (NEVER print letter-coded `1A, 2B, 3C` quizzes or blank `____` forms that force users to type manual codes. Use your host's native clickable interactive choice widget when supported, OR ask in 1–2 short, natural conversational sentences.), unless the user already supplied all details or explicitly wrote `"skip"` / `"use defaults"`:

1. **Source Document & Goal** — `Flatten phone scan` / `Extract my own signature` / `Retype to editable copy` / `Extract table to CSV` / `Redact / Compress / Watermark` (Optional custom goal: `____`)
2. **Target Paper Size** — `A4 (210×297 mm)` / `US Letter (8.5×11 in)` / `US Legal (8.5×14 in)` / `CR80 ID / Custom` (Optional size: `____`)
3. **Output Format** — `Crisp Vector PDF / Printable HTML` / `Lossless 300-600 DPI PNG` / `Transparent SVG + PNG (signatures)` / `Editable Word / Markdown / CSV` (Optional format: `____`)
4. **Special Handling** — `Keep color stamps & blue ink` / `Add security watermark` / `Strict portal file-size cap` (Optional notes: `____`)

## 3. Non-Negotiable Quality, High-Res & Authenticity Rules
1. **High-Resolution & Zero-Pixelation Mandate:** Never output blurry, low-res, or JPEG-blocky document images. Enforce **vector text/SVG/PDF** wherever possible, **`300 DPI` minimum** for full-page scans (`2480×3508 px` A4, `2550×3300 px` Letter, `2550×4200 px` Legal), and **`600 DPI` (`2000+ px` wide)** for transparent signature PNGs.
2. **Zero-Hallucination Transcription:** Transcribe names, dates, numbers, and clauses verbatim. Mark unreadable words `[ILLEGIBLE]` or `[?]` — NEVER invent text or numbers.
3. **Strict Anti-Forgery & Integrity Guardrail:** Only digitize the user's own signature or clean/retype the user's legitimate documents. NEVER forge another person's signature, transplant official seals onto unrelated documents, or alter signed legal/government records.
4. **Strict Online Fact-Checking:** Verify live agency upload caps, notarization rules, and legal exceptions online before quoting them; tag unverified local rules `[VERIFY]`.

## 4. Verified Paper & Archival Reference Table (ISO 216 & ISO 19005)
| Standard | Physical Size | Pixels @ 300 DPI | Native PDF Points | Key Use |
| :--- | :--- | :--- | :--- | :--- |
| **A4 (ISO 216)** | `210 × 297 mm` (`8.27×11.69 in`) | `2480 × 3508 px` | `595.28 × 841.89 pts` | Global & PH standard documents |
| **US Letter** | `8.5 × 11.0 in` (`215.9×279.4 mm`) | `2550 × 3300 px` | `612.0 × 792.0 pts` | US/North America & PH short bond |
| **US Legal** | `8.5 × 14.0 in` (`215.9×355.6 mm`) | `2550 × 4200 px` | `612.0 × 1008.0 pts` | Legal contracts & PH long bond |
| **CR80 ID Card** | `85.60 × 53.98 mm` | `1011 × 638 px` | `242.65 × 153.01 pts` | Front/back ID scan sheets |
| **Transparent Signature** | Tight-cropped | `2000+ px` wide @ `600 DPI` | Vector `SVG` preferred | Crisp placement on Word/PDF/HTML |
| **ISO 19005 PDF/A** | Vector + 300 DPI raster | `300 DPI` scan benchmark | Embedded fonts + sRGB ICC | 10+ year archival preservation |

## 5. Local Privacy-First Command & Tool Reference (Zero Cloud Upload)
| Task | Local Tool / Command | Why Local Wins |
| :--- | :--- | :--- |
| **Vector HTML -> Crisp PDF** | Browser Print (`Ctrl+P` -> Save as PDF, Margins: None, Background graphics: On) | Infinite vector sharpness, zero pixelation, 100% offline |
| **Compress Scanned PDF** | `gs -sDEVICE=pdfwrite -dPDFSETTINGS=/printer -dColorImageResolution=200 -o out.pdf in.pdf` | Shrinks scans to portal caps without blurry 72 DPI soup |
| **Linearize / Strip Metadata** | `qpdf --linearize --object-streams=generate in.pdf out.pdf` | Fast web view + clean structure without uploading private IDs |
| **600 DPI Transparent Signature** | Python Pillow / OpenCV RGBA threshold + soft anti-aliased alpha | Keeps real ink strokes crisp at `2000+ px` width with zero white box |
| **PDF/A-2b Archival Export** | LibreOffice / Ghostscript `-dPDFA=2 -dPDFACompatibilityPolicy=1` | Embeds 100% fonts + sRGB ICC profile per ISO 19005 |

See [`references/rules.md`](./references/rules.md) for complete anti-pixelation, anti-forgery, fact-checking, and QA rules.
