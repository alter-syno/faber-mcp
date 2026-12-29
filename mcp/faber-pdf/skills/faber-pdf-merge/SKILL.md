---
name: faber-pdf-merge
description: Combines multiple PDFs in exact order with clean bookmarks/outline, uniform page orientation, and zero re-compression quality loss. Part of Faber PDF (Utilities).
---

# Lossless PDF Merger, Bookmark & Page-Order Builder (`faber-pdf-merge`)

> **Suite:** Faber PDF · **Category:** Utilities · **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Combines multiple PDFs in exact order with clean bookmarks/outline, uniform page orientation, and zero re-compression quality loss.

- **Target audience:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Lossless PDF Merger, Bookmark & Page-Order Builder:
1. Input PDF files & exact merge order: ____
2. Output filename & path: ____
3. Bookmark/outline titles per section (optional): ____
4. Page size/rotation normalization needed (A4 / Letter / keep original): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Input PDF files & exact merge order | Required before finalizing | Ask once if missing |
| 2 | Output filename & path | Required before finalizing | Ask once if missing |
| 3 | Bookmark/outline titles per section (optional) | Required before finalizing | Ask once if missing |
| 4 | Page size/rotation normalization needed (A4 / Letter / keep original) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Lossless Merge** | Use `qpdf` or `pypdf.PdfWriter` so vector text and images are NOT rasterized or degraded | Verify online / official docs when version-sensitive |
| **Page Rotation** | Inspect `/Rotate` flags (90/180/270) so landscape appendices don't appear sideways | Verify online / official docs when version-sensitive |
| **Outline/Bookmarks** | Add top-level PDF outline entries per merged document for fast navigation | Verify online / official docs when version-sensitive |
| **Encrypted Inputs** | Detect password-protected or owner-restricted PDFs upfront (never bypass unauthorized locks) | Verify online / official docs when version-sensitive |
| **Verify Page Count** | Assert `output_pages == sum(input_pages)` after merge | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Re-printing PDFs through a virtual printer, bloating a 500 KB vector file into a 25 MB blurry bitmap.
2. **Avoid:** Forgetting to check lexicographical sort (`file10.pdf` before `file2.pdf`) when globbing inputs.
3. **Avoid:** Breaking internal hyperlinks or AcroForm field names when merging duplicate forms.
4. **Avoid:** Overwriting one of the source files as the output path.

## 7. Pre-Answer Action Checklist

- [ ] Print exact ordered input list and page counts before merging.
- [ ] Confirm lossless merge tool (`qpdf` / `pypdf`) rather than raster re-print.
- [ ] Verify output path is distinct from every input file.
- [ ] Assert total page count matches the sum of input pages.
- [ ] Confirm bookmarks and page orientations after merge.

## 8. Compact Output Template

```markdown
### Lossless PDF Merger, Bookmark & Page-Order Builder — Summary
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
- `/faber-pdf-merge` — *"Help me with lossless pdf merger, bookmark & page-order builder. Ask me the quick interactive questions first."*
- `/faber-pdf-merge` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pdf-merge` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
