---
name: faber-pdf
description: Entry point and router for Faber PDF (5 specialist skills) — PDF text/table extraction, merging, splitting, form field handling, metadata stripping, compression, and print-ready Markdown/HTML-to-PDF.
---

# Faber PDF Router (`faber-pdf`)

> **Category:** Utilities · **Total Skills:** 6 (1 router + 5 specialists)
> **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
PDF text/table extraction, merging, splitting, form field handling, metadata stripping, compression, and print-ready Markdown/HTML-to-PDF.

- **Built for:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-pdf-extract` | PDF Text, Table & Metadata Extraction Playbook | Extracts clean text, multi-column layouts, and structured tables from native or scanned PDFs using the right tool per document type. |
| `faber-pdf-merge` | Lossless PDF Merger, Bookmark & Page-Order Builder | Combines multiple PDFs in exact order with clean bookmarks/outline, uniform page orientation, and zero re-compression quality loss. |
| `faber-pdf-split` | Precision PDF Splitter & Page-Range Extractor | Splits large PDFs by exact page ranges, chapters/bookmarks, or file-size upload limits without losing vector sharpness. |
| `faber-pdf-forms` | PDF AcroForm Inspection, Filling & Flattening Guide | Inspects fillable AcroForm fields, maps structured JSON data cleanly, and flattens final signed/submitted PDFs safely. |
| `faber-pdf-clean` | PDF Compression, Metadata Scrubbing & Print-Ready Export | Shrinks bloated PDFs for email/portals, strips hidden author/GPS metadata, and builds clean print-ready PDFs from Markdown/HTML. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-pdf` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber PDF task do you need?
1. `faber-pdf-extract` — PDF Text, Table & Metadata Extraction Playbook
2. `faber-pdf-merge` — Lossless PDF Merger, Bookmark & Page-Order Builder
3. `faber-pdf-split` — Precision PDF Splitter & Page-Range Extractor
4. `faber-pdf-forms` — PDF AcroForm Inspection, Filling & Flattening Guide
5. `faber-pdf-clean` — PDF Compression, Metadata Scrubbing & Print-Ready Export
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-pdf` — *"Help me choose the right Faber PDF workflow. Ask me quick interactive questions first."*
- `/faber-pdf-extract` — *"Run pdf text, table & metadata extraction playbook with a dry-run preview first."*
- `/faber-pdf-clean` — *"Design pdf compression, metadata scrubbing & print-ready export using verified standards."*
