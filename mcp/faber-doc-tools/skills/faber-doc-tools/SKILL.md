---
name: faber-doc-tools
description: "Document redaction, security watermarks, crisp PDF/image compression, official A4/Letter templates, mail-merge, layout-preserving translation, Bates numbering, flightcheck & PDF/A archiving."
---

# Faber Doc Tools (`faber-doc-tools`)

> **Suite Router · 11 Skills** (1 router + 10 specialist skills)
> Physical paper-to-digital digitization, crisp transparent signatures, high-resolution non-pixelated 300-600 DPI / vector output, verified ISO 216 & PDF/A specs, and strict anti-forgery integrity.

## 1. Purpose & Routing Scope
Use `faber-doc-tools` when the user wants to **turn a photographed physical paper document or handwritten signature into a crisp, flat, editable digital copy**, or needs **document redaction, watermarks, portal compression, templates, mail-merge, translation, Bates numbering, flightcheck, or PDF/A archiving**.

Route immediately to the matching specialist skill below — never guess specs or fabricate document text:

| Skill | Title | Best For |
| :--- | :--- | :--- |
| `faber-doc-redact` | True Permanent PII Redaction & Sensitive-Data Scrubbing | Permanently removes sensitive PII (ID numbers, bank accounts, addresses, phone numbers, signatures) from documents and prevents fake black-box copy-paste leaks. |
| `faber-doc-watermark` | Clean Security Watermark & Copy-Control Overlay | Adds crisp diagonal or footer watermarks (`CONFIDENTIAL`, `DRAFT`, `COPY FOR [AGENCY] ONLY — [DATE]`) at 12-18% opacity so text stays readable while deterring misuse. |
| `faber-doc-compress` | Crisp Portal-Ready PDF & Document Image Compression | Shrinks oversized scanned PDFs and document photos to strict government, school, or email upload caps (<= 2 MB, <= 5 MB, <= 240 KB) without making text pixelated. |
| `faber-doc-template` | Print-Ready Official A4 / Letter Document Template Builder | Builds clean, reusable official templates (authorization letters, certificates, memos, acknowledgments, transmittals) with exact A4/Letter margins and signatory blocks. |
| `faber-mail-merge` | Zero-Error Batch Mail Merge (Letters, Certificates & Notices) | Prepares clean CSV/Excel datasets and templates to batch-generate 10-500 personalized letters, certificates, payslips, or notices with zero broken placeholders. |
| `faber-doc-translate` | Layout-Preserving Document Translation Spec | Translates photographed or digital documents while preserving original table structure, headings, dates, seals, and proper names/IDs intact. |
| `faber-doc-bates` | Bates Numbering, Exhibit Labeling & Packet Indexing | Organizes multi-document legal, HR, audit, or thesis packets with sequential Bates stamps (`DOC-0001`), exhibit tabs (`Exhibit A-1`), and a clean Master Index. |
| `faber-doc-proof` | Pre-Print & Pre-Submission Document Flightcheck | Audits final documents before printing or portal submission to catch orphan headings, cut-off tables, missing signature/date lines, and A4 vs US Letter margin clipping. |
| `faber-doc-archive` | ISO 19005 PDF/A Long-Term Archival & Naming Standard | Prepares durable, searchable PDF/A-2b archival documents with embedded fonts, sRGB ICC profiles, OCR text layers, and clean `YYYY-MM-DD_Type_Name.pdf` naming. |
| `faber-doc-auth-guide` | E-Signatures vs Wet-Ink & Notarization Practical Guide | Plain-language guide to when digital/e-signatures are legally valid (RA 8792, US ESIGN Act) versus when wet-ink signatures or notarization are required [VERIFY]. |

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
