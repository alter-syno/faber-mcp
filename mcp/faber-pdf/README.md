# Faber PDF (`faber-pdf`)

> **Utilities Suite · 6 Skills** (1 router + 5 specialists)
> PDF text/table extraction, merging, splitting, form field handling, metadata stripping, compression, and print-ready Markdown/HTML-to-PDF.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-pdf`](./skills/faber-pdf/SKILL.md) | Faber PDF Router | Entry point that routes to the matching specialist skill |
| [`faber-pdf-extract`](./skills/faber-pdf-extract/SKILL.md) | PDF Text, Table & Metadata Extraction Playbook | Extracts clean text, multi-column layouts, and structured tables from native or scanned PDFs using the right tool per document type. |
| [`faber-pdf-merge`](./skills/faber-pdf-merge/SKILL.md) | Lossless PDF Merger, Bookmark & Page-Order Builder | Combines multiple PDFs in exact order with clean bookmarks/outline, uniform page orientation, and zero re-compression quality loss. |
| [`faber-pdf-split`](./skills/faber-pdf-split/SKILL.md) | Precision PDF Splitter & Page-Range Extractor | Splits large PDFs by exact page ranges, chapters/bookmarks, or file-size upload limits without losing vector sharpness. |
| [`faber-pdf-forms`](./skills/faber-pdf-forms/SKILL.md) | PDF AcroForm Inspection, Filling & Flattening Guide | Inspects fillable AcroForm fields, maps structured JSON data cleanly, and flattens final signed/submitted PDFs safely. |
| [`faber-pdf-clean`](./skills/faber-pdf-clean/SKILL.md) | PDF Compression, Metadata Scrubbing & Print-Ready Export | Shrinks bloated PDFs for email/portals, strips hidden author/GPS metadata, and builds clean print-ready PDFs from Markdown/HTML. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-pdf`)
- **Local Installer:** Select `faber-pdf` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
