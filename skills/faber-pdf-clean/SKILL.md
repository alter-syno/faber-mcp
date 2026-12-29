---
name: faber-pdf-clean
description: Shrinks bloated PDFs for email/portals, strips hidden author/GPS metadata, and builds clean print-ready PDFs from Markdown/HTML. Part of Faber PDF (Utilities).
---

# PDF Compression, Metadata Scrubbing & Print-Ready Export (`faber-pdf-clean`)

> **Suite:** Faber PDF · **Category:** Utilities · **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Shrinks bloated PDFs for email/portals, strips hidden author/GPS metadata, and builds clean print-ready PDFs from Markdown/HTML.

- **Target audience:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for PDF Compression, Metadata Scrubbing & Print-Ready Export:
1. Goal (Compress size / Strip metadata / Convert Markdown or HTML to PDF): ____
2. Target file size or print spec (A4 / Letter / DPI): ____
3. Image quality priority (screen 72–150 DPI / print 300 DPI): ____
4. Available tools (Ghostscript / qpdf / Chromium / WeasyPrint): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Goal (Compress size / Strip metadata / Convert Markdown or HTML to PDF) | Required before finalizing | Ask once if missing |
| 2 | Target file size or print spec (A4 / Letter / DPI) | Required before finalizing | Ask once if missing |
| 3 | Image quality priority (screen 72–150 DPI / print 300 DPI) | Required before finalizing | Ask once if missing |
| 4 | Available tools (Ghostscript / qpdf / Chromium / WeasyPrint) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Ghostscript Presets** | `/screen` (72 dpi, smallest), `/ebook` (150 dpi, best web/portal balance), `/printer` (300 dpi, crisp print) | Verify online / official docs when version-sensitive |
| **Metadata Scrub** | Strip `/Author`, `/Creator`, `/Producer`, XMP history, and embedded edit trails with `exiftool` + `qpdf --linearize` | Verify online / official docs when version-sensitive |
| **Print CSS** | Use `@page { size: A4; margin: 18mm; }`, `break-inside: avoid` on tables/cards, and `print-color-adjust: exact` | Verify online / official docs when version-sensitive |
| **Font Embedding** | Subset-embed fonts so documents render identically on every machine without font substitution | Verify online / official docs when version-sensitive |
| **Size Audit** | Compare before/after byte size and visually check text sharpness + image readability | Verify online / official docs when version-sensitive |

## 5. Step-by-Step Execution Protocol

1. **Collect missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with optional free-text input.
2. **Fact-check online first** — verify any version-dependent CLI flag, platform quota, RFC rule, or standard before writing commands or claims.
3. **Screen safety & data-loss risks first** — surface destructive operations, secret-exposure risks, or irreversible steps before convenience optimizations.
4. **Apply exact baselines** — follow Section 4 standards strictly; show exact units, paths, formulas, and dry-run previews.
5. **Separate verified facts from assumptions** — label assumptions `[ESTIMATE]` and unverified external limits `[VERIFY]`.
6. **Deliver compact, usable output** — prefer tables, ready-to-paste templates, and dry-run commands over long narrative essays.
7. **Self-audit before replying** — run every item in Section 7 and verify zero generic AI filler.
8. **Offer one crisp next step** — ask what single item the user wants to execute, refine, or verify next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Running `/screen` (72 DPI) on a scanned ID or legal document and making small text unreadable.
2. **Avoid:** Removing only Info dictionary tags while leaving XMP XML metadata intact.
3. **Avoid:** Splitting table rows awkwardly across page breaks in HTML-to-PDF exports.
4. **Avoid:** Using `qpdf` alone expecting image downsampling (`qpdf` optimizes structure/streams, not image DPI).

## 7. Pre-Answer Action Checklist

- [ ] Match compression DPI preset to the document's actual use (portal vs print).
- [ ] Verify both Info dictionary and XMP metadata are scrubbed when privacy is requested.
- [ ] Check page breaks, margins, and headers/footers on print exports.
- [ ] Report exact before -> after file sizes and % reduction.
- [ ] Keep original high-res PDF as backup.

## 8. Compact Output Template

```markdown
### PDF Compression, Metadata Scrubbing & Print-Ready Export — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Risk Flags:** <None OR exact blocker>

### Action Plan / Table
| Item | Exact Value / Command / Rule | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification / dry-run step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Destructive or irreversible changes:** Always require an explicit dry-run preview and clear user confirmation before deleting, overwriting, or publishing.
- **Related suite router:** Return to `faber-pdf` when the user's request shifts to another task inside Faber PDF.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-pdf-clean` — *"Help me with pdf compression, metadata scrubbing & print-ready export. Ask me the quick interactive questions first."*
- `/faber-pdf-clean` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pdf-clean` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
