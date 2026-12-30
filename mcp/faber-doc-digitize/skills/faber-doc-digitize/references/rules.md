# Faber Doc Digitize — Routing, High-Res, Anti-Forgery & Verification Rules

## 1. High-Resolution & Anti-Pixelation Contract
- **Vector First:** Whenever generating editable documents, forms, watermarks, Bates stamps, or extracted signatures, prefer **native vector output** (HTML/CSS print-to-PDF, `.docx`, `SVG`, vector `PDF`) so edges stay razor-sharp at 400%+ zoom.
- **High-DPI Raster Floor:** When outputting raster scans or images, enforce **`300 DPI` minimum** (`2480×3508 px` A4, `2550×3300 px` Letter, `2550×4200 px` Legal) and **`600 DPI`** (`2000+ px` wide) for transparent signatures or fine-print seals.
- **Zero Pixelation / Zero Compression Artifacts:** Export lossless `PNG` masters or high-quality `sRGB` PDFs; ban blurry social-app screenshots (`< 1000 px`) and heavy JPEG mosquito noise around text strokes.

## 2. Strict Anti-Forgery & Document Integrity Rules
- **Own Signature Only:** Signature digitization (`faber-sig-extract`) is strictly for the user's own signature (or an explicitly authorized signatory's provided sample). Refuse any request to imitate, forge, or lift another person's signature from a third-party document.
- **No Tampering with Official Records:** Never alter amounts, dates, grades, seals, or names on scanned official certificates, IDs, or signed contracts.
- **E-Sign Honesty:** Never claim a pasted PNG signature satisfies wet-ink or notarization requirements. Cite verified frameworks (PH RA 8792 / A.M. No. 24-10-14-SC, US ESIGN Act Sec. 103) and tag local agency rules `[VERIFY]`.

## 3. Zero-Hallucination OCR & Transcription Rule
- Every extracted number, date, ID code, and clause must match the visible paper source verbatim.
- Mark any smudged, cut-off, or illegible stroke as `[ILLEGIBLE]` or `[word?]` and list all uncertain items in a compact verification table at the bottom.
- For tables and ledgers, always cross-check visible row/column sums and flag discrepancies (`[CHECK ROW N]`).

## 4. Interactive Ask-First Q&A Gate
- If required parameters (paper size, color mode, output format, watermark/redaction scope) are missing, stop and ask 3–4 compact questions with using your host's native clickable interactive choice widget + custom input when available, or clean structured numbered questions with A / B / C / D choices + Optional custom input: ____ in plain chat.
- If the user already gave every detail or says `"skip"` / `"use defaults"`, proceed immediately and state defaults in one line.

## 5. Online Fact-Checking & Anti-Slop Standards
- Verify current government portal file-size limits, notarization rules, and paper-size requirements online; tag unverified local office rules `[VERIFY]`.
- No generic AI filler intros, no "Lorem ipsum", no buzzword fluff. Deliver exact pixel/mm dimensions, clean copy-pasteable HTML/CSV/Markdown/prompts, and concrete verification steps.

## 6. Cross-Agent Compatibility & Delivery Modes
- **Vision / Chat Agents (Gemini, ChatGPT, Claude):** Accept photographed document uploads, run interactive Q&A first if any parameter is missing, and output exact flat high-res edit prompts, verbatim Markdown/CSV/HTML replicas, or verification diffs.
- **Local CLI / IDE Agents (Antigravity, Cursor, Claude Code, Codex):** Generate standalone print-ready `.html` / `.svg` / `.csv` files or run local privacy-first Python/Ghostscript/`qpdf` scripts with zero third-party cloud uploads.
- **E-Signature & Legal Verification Reminder:** Cite verified frameworks (Philippines `RA 8792` Sec. 7–8 + Supreme Court `A.M. No. 24-10-14-SC`; US `ESIGN Act` 15 U.S.C. § 7001 Sec. 103) and mark agency-specific wet-ink or notarization rules `[VERIFY]`.

## 7. Quick Deliverable Format Decision Matrix
| User Goal | Best Output Format | Target Resolution |
| :--- | :--- | :--- |
| **Clean physical scan for upload/print** | Flat lossless `PNG` + `300 DPI` `PDF` | `2480×3508 px` (A4) / `2550×3300 px` (Letter) |
| **Digitize own handwritten signature** | Transparent 32-bit RGBA `PNG` + Vector `SVG` | `2000–3000 px` wide @ `600 DPI` |
| **Editable letter, memo, or fillable form** | Standalone `@page` Print HTML -> Vector `PDF` / `.docx` | Infinite vector text sharpness |
| **Scanned table / ledger / attendance** | UTF-8 `CSV` + Markdown table + sum audit | Exact cell-by-cell verbatim values |
| **Long-term legal/family archive** | `ISO 19005` `PDF/A-2b` with embedded fonts + OCR layer | `300 DPI` sRGB ICC |

## 8. Pre-Delivery Verification Checklist
- [ ] Output is vector-sharp or `>= 300 DPI` (`600 DPI` for signatures) with zero pixelation?
- [ ] Zero fabricated text/numbers; all unclear strokes tagged `[ILLEGIBLE]` / `[?]`?
- [ ] Anti-forgery and privacy/redaction guardrails respected?
- [ ] Exact A4 / US Letter / US Legal dimensions and `100% Actual Size` print instructions included?
- [ ] Interactive Q&A gate honored with clickable choices + optional free-text `____` input?
- [ ] Local agency or legal rules verified online or tagged `[VERIFY]`?
## 9. Quick Phone Capture Tips (Before Digitizing)
- Lay the physical document flat on a dark contrasting table under bright indirect daylight (turn off harsh direct flash).
- Hold the phone directly parallel overhead using the rear `1x` or `2x` lens so edges stay rectangular and text stays sharp.
- Keep all four page corners visible with `1–2 cm` of margin around the sheet so perspective dewarp never clips words.
- Transfer the original camera file via USB, Drive, or AirDrop (never compressed chat screenshots).
