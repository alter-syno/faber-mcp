---
name: faber-doc-retype
description: "Converts photographed physical letters, certificates, memos, or forms into clean, editable Word (.docx), Markdown, HTML, or PDF replicas preserving exact layout and wording."
---

# Physical Document to Faithful Editable Digital Replica (`faber-doc-retype`)

> Part of **Faber Doc Digitize** (`faber-doc-digitize`) · Utilities Suite
> Focus: 100% faithful transcription and layout reconstruction of photographed physical documents into clean editable digital files (Word `.docx`, printable HTML/CSS, Markdown, or vector PDF) matching original typography hierarchy, margins, tables, alignment, and signature blocks — flagging unclear text `[ILLEGIBLE]` instead of guessing.

## 1. When to Activate
Activate `faber-doc-retype` whenever the user requests **physical document to faithful editable digital replica** — whether turning a phone photo of a physical document/signature into a crisp digital file, building a fillable/printable copy, or running a strict document verification, redaction, compression, or archival workflow.

## 2. Step 1 — Interactive Ask-First Q&A Gate (STOP ON TURN 1!)
If the user has NOT already supplied the parameters below (and has not said `"skip"` or `"use defaults"`), **STOP IMMEDIATELY and ask FIRST — DO NOT run Python code or generate files on Turn 1 until the user answers!**
- **Use your host's native clickable interactive choice widget + custom text input** whenever available.
- **Otherwise (plain chat like Gemini Web),** present the structured **A / B / C / D + Optional custom input** choices below so the user can pick cleanly or reply in plain words:

1. **Target Editable Format**
   - `A)` Printable HTML / PDF (exact A4/Letter layout, vector text)
   - `B)` Word-ready clean Markdown / `.docx` structure
   - `C)` Google Docs / Plain structured text with tables
   - *Optional custom input:* `____`
2. **Signature & Header Handling**
   - `A)` Include clean blank signature line(s) for fresh signing
   - `B)` Reserve exact placement box for my extracted transparent PNG/SVG signature
   - `C)` Transcribe existing printed names/titles only (flag handwritten marks as `[HANDWRITTEN SIGNATURE]`)
   - *Optional custom input:* `____`
3. **Paper Size & Margins**
   - `A)` A4 (210x297 mm, 1 in / 25.4 mm margins)
   - `B)` US Letter (8.5x11 in, 1 in margins)
   - `C)` Match exact visible layout of the photographed page
   - *Optional custom input:* `____`

*Optional extra notes:* `____`

## 3. Step 2 — Verified Technical Specifications
Apply these verified baselines (and fact-check any named agency/portal rule online before finalizing; tag unverified local rules `[VERIFY]`):

| Specification | Verified Baseline |
| :--- | :--- |
| **Zero-Hallucination Rule** | Transcribe EVERY word, number, date, and reference ID verbatim; mark unreadable spots `[ILLEGIBLE]` or `[VERIFY]` |
| **Vector Text Crispness** | Output native vector text (HTML/CSS/DOCX/PDF) so fonts never pixelate at any zoom or print size |
| **Layout Parity** | Preserve letterhead block, alignment, numbered clauses, indentation, tables, and signatory blocks |
| **Font Matching** | Match serif (Times/Georgia/Newsreader) vs sans-serif (Arial/Calibri/Inter) hierarchy cleanly |
| **Authenticity Guard** | Never fabricate official serial numbers, notary seals, or signatures on government/legal replicas |

## 4. Step 3 — Deliverable Structure (High-Res, Non-Pixelated & Saveable)
Once the user answers (or provides all inputs), deliver a concise, immediately actionable output in this exact order:

1. **Verified Spec Table** — Exact paper format (`mm` / `in` / `pts`), minimum crisp resolution (`300 DPI` / `600 DPI` / Vector `SVG`/`PDF`), color space (`sRGB`), and any `[VERIFY]` agency caveats.
2. **Primary Digital Output (Ready to Save or Run)** — Depending on the user's request:
   - Exact **flat, high-resolution, non-pixelated** editable replica (print-ready HTML/CSS with `@page`, clean Markdown, CSV, or `.docx` structure), OR
   - Exact **zero-slop image/scan cleanup prompt** enforcing crisp `300–600 DPI`, zero pixelation, intact real signatures/stamps, and flat straight-on output, OR
   - Exact **local reproducible command/script** (Python Pillow/OpenCV/PyMuPDF, Ghostscript, `qpdf`, or browser Print-to-PDF) so private documents never need to be uploaded to risky third-party sites.
3. **Verification & Anti-Error Checklist** — 4–5 concrete pass/fail checks (legibility at 200% zoom, zero `[ILLEGIBLE]` misses, `Ctrl+F` redaction test, `100% Actual Size` print check).

## 5. Deterministic Document Digitization Engine (NEVER Use Generative Image AI on Text Docs!)
> **CRITICAL ANTI-REFUSAL & ANTI-HALLUCINATION RULE:** **NEVER** send photographed contracts, forms, letters, IDs, or signed documents to a generative image-editing model (Imagen / DALL-E / Nano Banana). Generative image models both **hallucinate/garble text** AND trigger **safety refusals** (*"I don't seem to have access to that content"*) on real signed documents!

Instead, ALWAYS digitize physical documents using one of these **2 deterministic, 100% reliable methods**:
1. **Flat 300 DPI Scanner-Grade PNG / PDF (Deterministic Python — NEVER Binary `adaptiveThreshold`!):**
   When running in Gemini, ChatGPT, or a local agent with Python (`Pillow` / `OpenCV` / `numpy` / `reportlab` / `img2pdf`) AFTER the user answers the Ask-First Q&A Gate:
   - **Step A — Sort & Deduplicate Pages FIRST:** Visually read page headings/clause numbers (`1.`, `14.`, `Page 1`, `Signature`) to skip duplicate uploads and order strictly **Page 1 -> Page 2 -> ...** (NEVER trust raw upload order!).
   - **Step B — Clean Dewarp & Inset Border Crop:** Perspective-dewarp to a flat rectangle, then **crop 1.5–2% inset** inside detected paper edges so **zero dark table border lines or corner shadow strips** survive.
   - **Step C — Smooth Anti-Aliased Background-Division Normalization (BANNED: `cv2.adaptiveThreshold` / 1-bit B&W!):**
     Never binarize into 1-bit black & white (which breaks thin handwritten pen strokes, creates jagged pixelated letters, and sprays black speckle dust!). Instead, estimate the smooth background illumination (`cv2.GaussianBlur` / large morphological close `ksize=51–101` per channel or L-channel), compute `norm = np.clip((img.astype(np.float32) / np.maximum(bg, 1.0)) * 255.0, 0, 255)`, gently lift bright paper `>= 235` to clean `#FFFFFF`, and smoothly darken ink (`gamma ~1.2`) while keeping full **256-level anti-aliased RGB/grayscale**.
   - **Step D — Zero-Clip 300 DPI Canvas Framing:** Resize cleanly (`INTER_CUBIC` / `LANCZOS`) and center inside a `300 DPI` white canvas (`A4 2480×3508 px`, `Letter 2550×3300 px`, `Legal 2550×4200 px`) with generous `12–15 mm` clean white margins so **no top or bottom lines ever clip**, then save lossless `PNG` and/or `PDF`.
2. **Editable Verbatim Digital Copy (Print-Ready HTML/CSS `@page` / `.docx` / Markdown):**
   - Transcribe every clause, table, heading, date, and signatory block verbatim (marking any unclear word `[ILLEGIBLE]`) into a clean standalone **A4/Letter print-ready HTML file** (Ctrl+P -> Save as crisp vector PDF) or `.docx` / Markdown file.

## 6. Verified ISO 216 Paper & Native PDF Geometry Table
| Paper Format | Physical Size | Pixels @ 300 DPI | Native PDF Points (`1/72 in`) | Common Region / Use |
| :--- | :--- | :--- | :--- | :--- |
| **A4 (ISO 216)** | `210 × 297 mm` (`8.27×11.69 in`) | `2480 × 3508 px` | `595.28 × 841.89 pts` | Global, EU, PH official standard |
| **US Letter** | `8.5 × 11.0 in` (`215.9×279.4 mm`) | `2550 × 3300 px` | `612.0 × 792.0 pts` | US, Canada, PH short bond |
| **US Legal** | `8.5 × 14.0 in` (`215.9×355.6 mm`) | `2550 × 4200 px` | `612.0 × 1008.0 pts` | Contracts, notarized PH long bond |
| **CR80 ID Card** | `85.60 × 53.98 mm` | `1011 × 638 px` | `242.65 × 153.01 pts` | Standard ID front/back sheet |

## 7. Local Privacy-First Capture & Export Workflow
1. **Phone Capture Hygiene:** Place paper on a flat, dark contrasting surface under bright indirect daylight; hold phone parallel to the page (`2x` lens if possible to reduce edge barrel distortion); disable harsh direct camera flash on glossy paper/IDs.
2. **Lossless Transfer:** Transfer original photos via USB, AirDrop, Google Drive, or Document mode — NEVER standard Messenger/WhatsApp compression (which destroys fine 8–10 pt text and makes scans pixelated).
3. **Vector vs Raster Choice:** Keep retyped letters, forms, watermarks, Bates stamps, and traced signatures as **vector** (`HTML -> PDF`, `.docx`, `SVG`). Keep flattened scans at **`300 DPI` minimum** (`600 DPI` for signatures/fine seals) in `24-bit sRGB`.
4. **Print Handoff:** Always print at **`100% Actual Size`** on matching paper stock (never let A4 shrink onto Letter or clip bottom signature lines).

## 8. High-Resolution & Anti-Pixelation Quality Floor
| Deliverable Type | Minimum Crisp Resolution | Preferred Format | Pixelation Check |
| :--- | :--- | :--- | :--- |
| **Full-Page Scanned Document** | `300 DPI` (`2480×3508 px` A4 / `2550×3300 px` Letter) | Lossless `PNG` or high-res `PDF` | Small 9–10 pt body text stays razor-sharp at 200% zoom |
| **Extracted Transparent Signature** | `600 DPI` (`2000–3000 px` wide) | Vector `SVG` + 32-bit RGBA `PNG` | Smooth anti-aliased ink taper, zero white rectangular box |
| **Retyped Letter / Fillable Form** | Infinite (native vector text & CSS borders) | Print-ready `HTML -> PDF` / `.docx` | Zero raster blur at 400%+ zoom |
| **ID Front & Back Sheet** | `300 DPI` (`1011×638 px` per CR80 card) | Lossless `PNG` / `PDF` | Fine micro-text and MRZ characters 100% legible |
| **Stamps, Seals & Letterheads** | `300–600 DPI` full `24-bit sRGB` color | Lossless `PNG` / `PDF` | Circular seal lettering crisp, zero 1-bit B&W dropout |

## 9. Local Privacy-First CLI & Browser Export Recipes
- **Browser Print-to-PDF (Vector):** Open generated HTML -> `Ctrl+P` -> Destination: `Save as PDF` -> Paper size: exact `A4` / `Letter` / `Legal` -> Scale: `100%` -> Enable `Background graphics`.
- **Ghostscript Clean Compression:** `gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.6 -dColorImageResolution=200 -dGrayImageResolution=200 -dNOPAUSE -dBATCH -sOutputFile=clean.pdf input.pdf`
- **Redaction Zero-Hit Verification:** Open redacted PDF -> `Ctrl+A` -> `Ctrl+C` -> paste into plain text editor -> `Ctrl+F` for every scrubbed name/ID/account number -> verify **0 matches**.
- **Signature Transparency Check:** Drop extracted PNG/SVG onto a light-gray `#E5E7EB` test canvas to confirm **zero white box** and smooth anti-aliased edges before pasting onto final documents.

## 10. Print-Ready `@page` Vector HTML Baseline (Zero Pixelation)
When delivering a retyped document, fillable form, official template, or ID scan sheet as standalone HTML for browser Print-to-PDF:
```css
@page {
  size: A4 portrait; /* Switch to 'letter' or 'legal' when requested */
  margin: 20mm 22mm;
}
@media print {
  html, body { background: #ffffff; color: #111111; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .no-print { display: none !important; }
  table, .signature-block { break-inside: avoid; }
}
```

## 11. Portal Upload & DPI Size-Budget Tuning Table
| Portal Cap | Recommended Strategy | Minimum Safe Text DPI |
| :--- | :--- | :--- |
| **`<= 240 KB`** | Single-page vector PDF or `88–90%` sRGB JPEG at exact portal pixels | `200–300 DPI` |
| **`<= 1 MB` – `2 MB`** | Vector text + `200 DPI` downsampled color images (`qpdf` linearized) | `200 DPI` |
| **`<= 5 MB` – `10 MB`** | Full `300 DPI` sRGB scans with embedded fonts & searchable OCR layer | `300 DPI` |
| **Print Master / Archive** | Lossless `PNG` (`300–600 DPI`) or `ISO 19005 PDF/A-2b` with ICC profile | `300–600 DPI` |

## 12. Common Failure Modes to Prevent
- **Avoid:** Silently 'auto-correcting' or guessing blurry ID numbers, peso/dollar amounts, or dates instead of marking `[VERIFY]`.
- **Avoid:** Turning a crisp typed page into a blurry raster image instead of native editable vector text.
- **Avoid:** Dropping footers, page numbers, or witness signature blocks from the bottom of the page.

See [`references/rules.md`](./references/rules.md) for strict high-resolution anti-pixelation rules, anti-forgery guardrails, legal e-signature verification, and QA criteria.
