# Faber Doc Tools (`faber-doc-tools`)

> **Utilities Suite · 11 Skills** (1 router + 10 specialists)
> Document redaction, security watermarks, crisp PDF/image compression, official A4/Letter templates, mail-merge, layout-preserving translation, Bates numbering, flightcheck & PDF/A archiving.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-doc-tools`](./skills/faber-doc-tools/SKILL.md) | Faber Doc Tools Router | Entry point that routes to the matching specialist skill |
| [`faber-doc-redact`](./skills/faber-doc-redact/SKILL.md) | True Permanent PII Redaction & Sensitive-Data Scrubbing | Permanently removes sensitive PII (ID numbers, bank accounts, addresses, phone numbers, signatures) from documents and prevents fake black-box copy-paste leaks. |
| [`faber-doc-watermark`](./skills/faber-doc-watermark/SKILL.md) | Clean Security Watermark & Copy-Control Overlay | Adds crisp diagonal or footer watermarks (`CONFIDENTIAL`, `DRAFT`, `COPY FOR [AGENCY] ONLY — [DATE]`) at 12-18% opacity so text stays readable while deterring misuse. |
| [`faber-doc-compress`](./skills/faber-doc-compress/SKILL.md) | Crisp Portal-Ready PDF & Document Image Compression | Shrinks oversized scanned PDFs and document photos to strict government, school, or email upload caps (<= 2 MB, <= 5 MB, <= 240 KB) without making text pixelated. |
| [`faber-doc-template`](./skills/faber-doc-template/SKILL.md) | Print-Ready Official A4 / Letter Document Template Builder | Builds clean, reusable official templates (authorization letters, certificates, memos, acknowledgments, transmittals) with exact A4/Letter margins and signatory blocks. |
| [`faber-mail-merge`](./skills/faber-mail-merge/SKILL.md) | Zero-Error Batch Mail Merge (Letters, Certificates & Notices) | Prepares clean CSV/Excel datasets and templates to batch-generate 10-500 personalized letters, certificates, payslips, or notices with zero broken placeholders. |
| [`faber-doc-translate`](./skills/faber-doc-translate/SKILL.md) | Layout-Preserving Document Translation Spec | Translates photographed or digital documents while preserving original table structure, headings, dates, seals, and proper names/IDs intact. |
| [`faber-doc-bates`](./skills/faber-doc-bates/SKILL.md) | Bates Numbering, Exhibit Labeling & Packet Indexing | Organizes multi-document legal, HR, audit, or thesis packets with sequential Bates stamps (`DOC-0001`), exhibit tabs (`Exhibit A-1`), and a clean Master Index. |
| [`faber-doc-proof`](./skills/faber-doc-proof/SKILL.md) | Pre-Print & Pre-Submission Document Flightcheck | Audits final documents before printing or portal submission to catch orphan headings, cut-off tables, missing signature/date lines, and A4 vs US Letter margin clipping. |
| [`faber-doc-archive`](./skills/faber-doc-archive/SKILL.md) | ISO 19005 PDF/A Long-Term Archival & Naming Standard | Prepares durable, searchable PDF/A-2b archival documents with embedded fonts, sRGB ICC profiles, OCR text layers, and clean `YYYY-MM-DD_Type_Name.pdf` naming. |
| [`faber-doc-auth-guide`](./skills/faber-doc-auth-guide/SKILL.md) | E-Signatures vs Wet-Ink & Notarization Practical Guide | Plain-language guide to when digital/e-signatures are legally valid (RA 8792, US ESIGN Act) versus when wet-ink signatures or notarization are required [VERIFY]. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **High-Resolution & Anti-Pixelation Mandate** — vector `SVG`/`PDF`/`HTML` or `300-600 DPI` lossless masters.
- **Strict Anti-Forgery & Zero-Hallucination Accuracy** — verbatim transcription with `[ILLEGIBLE]` / `[?]` markers.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies ISO 216, PDF/A, e-sign & agency rules; tags unverified items `[VERIFY]`.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-doc-tools`)
- **Local Installer:** Select `faber-doc-tools` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
