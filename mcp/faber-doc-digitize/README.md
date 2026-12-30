# Faber Doc Digitize (`faber-doc-digitize`)

> **Utilities Suite · 11 Skills** (1 router + 10 specialists)
> Physical paper-to-digital document & signature digitization: dewarp/flatten phone scans, transparent signature extraction, faithful Word/PDF retyping, handwriting OCR, table scanning, fillable forms, stamps & ID scan sheets.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-doc-digitize`](./skills/faber-doc-digitize/SKILL.md) | Faber Doc Digitize Router | Entry point that routes to the matching specialist skill |
| [`faber-paper-flatten`](./skills/faber-paper-flatten/SKILL.md) | Physical Document Dewarp, Shadow Removal & Flat 300 DPI Scan | Turns angled phone photos of physical paper documents into flat, shadow-free, non-pixelated 300 DPI A4/Letter scanner-grade digital copies. |
| [`faber-sig-extract`](./skills/faber-sig-extract/SKILL.md) | Handwritten Signature to Transparent PNG & Vector SVG | Extracts the user's own handwritten pen signature from white or lined paper into a razor-sharp, non-pixelated transparent PNG (600 DPI) and clean vector SVG. |
| [`faber-doc-retype`](./skills/faber-doc-retype/SKILL.md) | Physical Document to Faithful Editable Digital Replica | Converts photographed physical letters, certificates, memos, or forms into clean, editable Word (.docx), Markdown, HTML, or PDF replicas preserving exact layout and wording. |
| [`faber-handwrite-ocr`](./skills/faber-handwrite-ocr/SKILL.md) | Handwritten Notes, Whiteboards & Paper Forms Transcription | Transcribes messy handwritten notebooks, meeting whiteboards, and filled paper forms into clean, structured digital text with explicit uncertainty markers. |
| [`faber-table-scan`](./skills/faber-table-scan/SKILL.md) | Photographed Paper Tables & Ledgers to Clean CSV / Excel | Extracts photographed printed or handwritten tables, ledgers, attendance sheets, and gradebooks into verified CSV, Excel-ready, and Markdown tables with math cross-checks. |
| [`faber-form-digitize`](./skills/faber-form-digitize/SKILL.md) | Paper Form to Clean Fillable Digital HTML / PDF Form | Turns a photographed blank or sample paper form into a clean, print-ready fillable digital HTML/PDF/Word form preserving every field, checkbox, and signature block. |
| [`faber-stamp-clean`](./skills/faber-stamp-clean/SKILL.md) | Letterhead, Dry Seal & Rubber Stamp Scan Preservation | Cleanly preserves and sharpens legitimate letterheads, dry seals, and wet rubber stamps on your own scanned documents without smearing or erasing underlying text. |
| [`faber-id-scan-prep`](./skills/faber-id-scan-prep/SKILL.md) | Front & Back Physical ID Scan Sheet & Safety Watermark | Aligns, dewarps, and combines front-and-back photos of a physical ID onto one crisp printable A4/Letter sheet with optional purpose/date security watermark. |
| [`faber-book-deskew`](./skills/faber-book-deskew/SKILL.md) | Curved Book Page, Gutter Shadow & Spread Cleanup | Flattens curved book spines, removes dark center gutter shadows, and splits double-page phone photos into crisp, non-pixelated single pages. |
| [`faber-doc-compare`](./skills/faber-doc-compare/SKILL.md) | Physical Printed/Signed Document vs Digital Draft Diff | Compares a photographed physical printed or signed copy against a digital draft to catch missing paragraphs, altered figures, or handwritten margin edits. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **High-Resolution & Anti-Pixelation Mandate** — vector `SVG`/`PDF`/`HTML` or `300-600 DPI` lossless masters.
- **Strict Anti-Forgery & Zero-Hallucination Accuracy** — verbatim transcription with `[ILLEGIBLE]` / `[?]` markers.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies ISO 216, PDF/A, e-sign & agency rules; tags unverified items `[VERIFY]`.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-doc-digitize`)
- **Local Installer:** Select `faber-doc-digitize` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
