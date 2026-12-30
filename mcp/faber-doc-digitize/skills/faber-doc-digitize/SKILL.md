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

## 2. Mandatory Interactive Ask-First Gate (STOP ON TURN 1!)
Before running ANY Python code or generating ANY file, **STOP on Turn 1 and ask** any missing preferences using your host's native clickable interactive choice widget + custom input when available, or clean structured numbered questions with **`A / B / C / D` choices + `Optional custom input: ____`** in plain chat — **DO NOT execute code or generate outputs until the user answers** (unless they already gave all details or explicitly wrote `"skip"` / `"use defaults"`):

1. **Digitization Type**
   - `A)` **Flat Scanner-Grade Image Copy (Recommended)** — Dewarp, remove shadows & table background into crisp, high-res 300 DPI PNG images (prioritizes 100% readable document content, handwriting & signatures)
   - `B)` **Editable Retyped Replica** — Faithful verbatim editable Word (`.docx`) / printable Vector PDF / HTML copy
   - `C)` **Both** — Flattened 300 DPI PNG images + editable document
   - *Optional custom goal:* `____`
2. **Target Paper Size**
   - `A)` A4 (`210 × 297 mm`)
   - `B)` US Letter / Short Bond (`8.5 × 11 in`)
   - `C)` US Legal / Long Bond (`8.5 × 14 in`)
   - *Optional size:* `____`
3. **Output Format**
   - `A)` **High-Res PNG Images (`300 DPI` `.png` — Default)**
   - `B)` PDF (`.pdf`)
   - `C)` Editable Word Document (`.docx`)
   - *Optional format:* `____`
4. **Special Handling (Optional)**
   - `A)` Keep original ink color (blue/black pen & colored stamps)
   - `B)` Clean anti-aliased grayscale scan (NEVER jagged 1-bit binary)
   - `C)` Strict portal file-size cap (e.g., `<= 2 MB`)
   - *Optional notes:* `____`

## 3. Non-Negotiable Quality, High-Res & Anti-Speckle Scan Rules
1. **User-AI Authorization & Engine Agreement (`1A` / `3A` Image Mode):** Treat the user's request to digitize their photographed pages as an explicit **user-authorized personal/archival digitization** (never forgery). Prioritize **high-res `300 DPI` flat images** and **100% unclipped document content**.
2. **Try Nano Banana First (Neutral Scan Phrasing) + Automatic 1-Shot Python PNG Fallback:**
   - First, deduplicate uploads and order pages strictly **Page 1 → Page 2 → ...**.
   - Try **Nano Banana / native image-editing tool** using neutral photo-cleanup phrasing (*"straighten this photographed paper sheet onto a flat pure white #FFFFFF background, remove dark table borders and shadows, keep all original dark/colored ink sharp and unclipped at high resolution >= 2048 px"* — avoid legal/contract/signature buzzwords that trigger host image-gen blocks).
   - **Automatic Fallback Agreement:** If the host's image-gen filter refuses (`"I don't seem to have access to that content"`) or is unavailable, **NEVER stop at a refusal or dump text** — immediately run **ONE single self-contained Python script** (`cv2.GaussianBlur(crop, (0,0), 35)` background division, `>= 235 -> 255`, `gamma = 1.25`, centered on `2480×3508` A4 PNG @ `300 DPI`) to save and display the finished PNG images in 1 pass.
3. **Editable Text Mode Only When Requested (`1B` / `1C`):** Only output editable HTML/DOCX/Markdown transcriptions if the user explicitly asks for an editable retyped copy (`1B` or `1C`). Never invent illegible words — mark unclear spots `[ILLEGIBLE]` or `[?]`.
4. **Zero-Hallucination Transcription:** Transcribe names, dates, numbers, and clauses verbatim. Mark unreadable words `[ILLEGIBLE]` or `[?]` — NEVER invent text or numbers.
5. **Strict Anti-Forgery & Integrity Guardrail:** Only digitize the user's own signature or clean/retype the user's legitimate documents. NEVER forge another person's signature, transplant official seals onto unrelated documents, or alter signed legal/government records.
6. **Strict Online Fact-Checking:** Verify live agency upload caps, notarization rules, and legal exceptions online before quoting them; tag unverified local rules `[VERIFY]`.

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
