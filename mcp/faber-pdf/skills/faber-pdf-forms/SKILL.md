---
name: faber-pdf-forms
description: Inspects fillable AcroForm fields, maps structured JSON data cleanly, and flattens final signed/submitted PDFs safely. Part of Faber PDF (Utilities).
---

# PDF AcroForm Inspection, Filling & Flattening Guide (`faber-pdf-forms`)

> **Suite:** Faber PDF · **Category:** Utilities · **Standards:** ISO 32000-2 (PDF 2.0), PDF/A-2b archival standard, pypdf / pdfplumber / qpdf / Ghostscript / Chromium headless print CSS (`@page`).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Inspects fillable AcroForm fields, maps structured JSON data cleanly, and flattens final signed/submitted PDFs safely.

- **Target audience:** students, professionals, researchers, and developers extracting, merging, splitting, filling, and optimizing PDF documents.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for PDF AcroForm Inspection, Filling & Flattening Guide:
1. Form PDF path & whether it has interactive AcroForm fields or is flat/scanned: ____
2. Values to fill (non-sensitive or placeholder-mapped): ____
3. Flatten after filling? (Yes for final submission / No to keep editable): ____
4. Environment (Python `pypdf`/`fillpdf` / `pdftk` / `pdf-lib`): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Form PDF path & whether it has interactive AcroForm fields or is flat/scanned | Required before finalizing | Ask once if missing |
| 2 | Values to fill (non-sensitive or placeholder-mapped) | Required before finalizing | Ask once if missing |
| 3 | Flatten after filling? (Yes for final submission / No to keep editable) | Required before finalizing | Ask once if missing |
| 4 | Environment (Python `pypdf`/`fillpdf` / `pdftk` / `pdf-lib`) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Inspect Field Names** | Dump exact `/T` field keys, types (`/Tx` text, `/Btn` checkbox/radio, `/Ch` dropdown), and allowed `/On` values first | Verify online / official docs when version-sensitive |
| **Checkbox Values** | Checkboxes use PDF-specific export values (`/Yes`, `/On`, `/1`) — read the field's `/AP/N` dictionary instead of guessing | Verify online / official docs when version-sensitive |
| **NeedAppearances** | Set `/NeedAppearances` or regenerate appearance streams so values display in Chrome, Preview, and Acrobat | Verify online / official docs when version-sensitive |
| **Privacy First** | Never log or echo government IDs, TIN/SSS numbers, bank details, or signatures in plaintext chat | Verify online / official docs when version-sensitive |
| **Flatten Carefully** | Flatten only a copy (`_final.pdf`) so the editable draft remains intact for corrections | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Filling form fields with `pypdf` without regenerating appearance streams, causing fields to look blank in macOS Preview or browsers.
2. **Avoid:** Guessing checkbox value `true` when the PDF expects `/Yes` or `/Choice1`.
3. **Avoid:** Trying to fill a flat scanned PDF with AcroForm tools instead of coordinate overlay.
4. **Avoid:** Flattening over the only copy of the form and losing editability.

## 7. Pre-Answer Action Checklist

- [ ] Dump and verify exact field names and checkbox export values before writing.
- [ ] Verify filled text renders visibly across viewers (appearance streams updated).
- [ ] Keep sensitive PII out of chat logs and version control.
- [ ] Save filled/flattened output to a new filename, preserving the template.
- [ ] Verify no text overflows or clips inside narrow form boxes.

## 8. Compact Output Template

```markdown
### PDF AcroForm Inspection, Filling & Flattening Guide — Summary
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
- `/faber-pdf-forms` — *"Help me with pdf acroform inspection, filling & flattening guide. Ask me the quick interactive questions first."*
- `/faber-pdf-forms` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pdf-forms` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
