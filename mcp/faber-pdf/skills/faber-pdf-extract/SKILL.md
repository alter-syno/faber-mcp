---
name: faber-pdf-extract
description: Extracts clean text, multi-column layouts, and structured tables from native or scanned PDFs using the right tool per document type. Part of Faber PDF (Utilities).
---

# PDF Text, Table & Metadata Extraction Playbook (`faber-pdf-extract`)

> **Suite:** Faber PDF · **Category:** Utilities · **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Extracts clean text, multi-column layouts, and structured tables from native or scanned PDFs using the right tool per document type.

- **Target audience:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for PDF Text, Table & Metadata Extraction Playbook:
1. PDF type (native text / scanned image / multi-column / table-heavy): ____
2. Target output format (Markdown / CSV / JSON / plain text): ____
3. Page range or full document: ____
4. Environment (Python / Node / CLI only): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | PDF type (native text / scanned image / multi-column / table-heavy) | Required before finalizing | Ask once if missing |
| 2 | Target output format (Markdown / CSV / JSON / plain text) | Required before finalizing | Ask once if missing |
| 3 | Page range or full document | Required before finalizing | Ask once if missing |
| 4 | Environment (Python / Node / CLI only) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Native vs Scanned** | Test selectable text first (`pdftotext` or `pypdf`); if empty/garbled, route to OCR (`ocrmypdf` / Tesseract) | Verify online / official docs when version-sensitive |
| **Table Extractor** | Use `pdfplumber` or `camelot` for bordered/aligned tables — plain text extractors scramble columns | Verify online / official docs when version-sensitive |
| **Layout Preservation** | Pass `-layout` to `pdftotext` or use `pymupdf` (`fitz`) block-sorting for 2-column academic papers | Verify online / official docs when version-sensitive |
| **Encoding Check** | Watch for ligatures (`fi`, `fl`) and missing ToUnicode CMaps that produce garbled glyphs | Verify online / official docs when version-sensitive |
| **Exact Verification** | Spot-check extracted totals, row counts, and headers against original PDF pages | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Running `pypdf.extract_text()` on a scanned image PDF and getting blank output without diagnosing OCR need.
2. **Avoid:** Merging two-column academic text horizontally line-by-line into unreadable salad.
3. **Avoid:** Losing negative signs, currency symbols, or wrapped table headers in financial statements.
4. **Avoid:** Hallucinating numbers that were blurred or cut off in a low-DPI scan.

## 7. Pre-Answer Action Checklist

- [ ] Verify whether the PDF has embedded text or requires OCR first.
- [ ] Choose table-aware extraction when rows/columns matter.
- [ ] Spot-check row count, headers, and numeric totals against source pages.
- [ ] Flag illegible or low-DPI scanned regions with `[VERIFY]` instead of guessing.
- [ ] Keep original source PDF read-only.

## 8. Compact Output Template

```markdown
### PDF Text, Table & Metadata Extraction Playbook — Summary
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
- `/faber-pdf-extract` — *"Help me with pdf text, table & metadata extraction playbook. Ask me the quick interactive questions first."*
- `/faber-pdf-extract` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pdf-extract` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
