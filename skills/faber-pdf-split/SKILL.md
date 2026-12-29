---
name: faber-pdf-split
description: Splits large PDFs by exact page ranges, chapters/bookmarks, or file-size upload limits without losing vector sharpness. Part of Faber PDF (Utilities).
---

# Precision PDF Splitter & Page-Range Extractor (`faber-pdf-split`)

> **Suite:** Faber PDF · **Category:** Utilities · **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Splits large PDFs by exact page ranges, chapters/bookmarks, or file-size upload limits without losing vector sharpness.

- **Target audience:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Precision PDF Splitter & Page-Range Extractor:
1. Source PDF & total page count: ____
2. Split mode (exact ranges / every N pages / by bookmark / max MB per chunk): ____
3. Output naming pattern: ____
4. Tooling available (Python `pypdf` / `qpdf` / `pdfseparate`): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Source PDF & total page count | Required before finalizing | Ask once if missing |
| 2 | Split mode (exact ranges / every N pages / by bookmark / max MB per chunk) | Required before finalizing | Ask once if missing |
| 3 | Output naming pattern | Required before finalizing | Ask once if missing |
| 4 | Tooling available (Python `pypdf` / `qpdf` / `pdfseparate`) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **1-Indexed Clarity** | Always confirm 1-indexed human page numbers (`pages 1–5`) vs 0-indexed code slices (`0:5`) | Verify online / official docs when version-sensitive |
| **Upload Size Splits** | For government/portal upload caps (e.g. 2 MB / 5 MB / 10 MB), split + compress and verify exact byte size | Verify online / official docs when version-sensitive |
| **Non-Overlapping Ranges** | Validate ranges have zero gaps or accidental duplicates unless explicitly requested | Verify online / official docs when version-sensitive |
| **Lossless Split** | Use `qpdf input.pdf --pages . 1-5 -- out.pdf` or `pypdf` to preserve vector fonts | Verify online / official docs when version-sensitive |
| **Range Verification** | Print exact page count and byte size of every generated chunk | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Off-by-one errors between printed page numbers (after Roman numeral front matter `i–iv`) and physical PDF page indices.
2. **Avoid:** Splitting a 200-page PDF into 200 loose files directly in the user's Desktop instead of a subfolder.
3. **Avoid:** Assuming equal page count equals equal file size (image-heavy pages can be 50× larger than text pages).
4. **Avoid:** Overwriting existing files when re-running a split.

## 7. Pre-Answer Action Checklist

- [ ] Clarify printed page numbers vs physical 1-based PDF page indices.
- [ ] Place split outputs inside a dedicated output folder.
- [ ] Verify every requested range is covered with zero off-by-one slips.
- [ ] Check final byte size of each chunk against any portal upload limit.
- [ ] Keep original PDF untouched.

## 8. Compact Output Template

```markdown
### Precision PDF Splitter & Page-Range Extractor — Summary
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
- `/faber-pdf-split` — *"Help me with precision pdf splitter & page-range extractor. Ask me the quick interactive questions first."*
- `/faber-pdf-split` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pdf-split` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
