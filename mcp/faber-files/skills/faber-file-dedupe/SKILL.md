---
name: faber-file-dedupe
description: Finds exact duplicate files by size pre-filter + SHA-256 hash, previews keep-vs-remove rules, and never deletes without explicit confirmation. Part of Faber Files (Utilities).
---

# SHA-256 Duplicate File Audit & Safe Deduplication (`faber-file-dedupe`)

> **Suite:** Faber Files · **Category:** Utilities · **Standards:** POSIX path hygiene, Windows MAX_PATH (260 chars) & reserved device names (CON/PRN/AUX/NUL), SHA-256 content hashing (FIPS 180-4), ISO 8601 date prefixes (YYYY-MM-DD), ZIP/TAR.GZ archive safety (Zip Slip prevention).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Finds exact duplicate files by size pre-filter + SHA-256 hash, previews keep-vs-remove rules, and never deletes without explicit confirmation.

- **Target audience:** developers, students, office workers, and creators organizing cluttered local or cloud folders safely.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for SHA-256 Duplicate File Audit & Safe Deduplication:
1. Target folder(s) & OS (Windows / macOS / Linux): ____
2. Keep policy (oldest / newest / shortest path / specific folder): ____
3. Action mode (report only / move duplicates to quarantine / delete with confirm): ____
4. Excluded folders or extensions (e.g. .git, node_modules, .env): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target folder(s) & OS (Windows / macOS / Linux) | Required before finalizing | Ask once if missing |
| 2 | Keep policy (oldest / newest / shortest path / specific folder) | Required before finalizing | Ask once if missing |
| 3 | Action mode (report only / move duplicates to quarantine / delete with confirm) | Required before finalizing | Ask once if missing |
| 4 | Excluded folders or extensions (e.g. .git, node_modules, .env) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Two-Phase Hashing** | Group by exact byte size first, then SHA-256 only size-matched groups (cuts I/O by 80–95%) | Verify online / official docs when version-sensitive |
| **Zero-Byte Guard** | Skip 0-byte marker files (.gitkeep, __init__.py) unless explicitly requested | Verify online / official docs when version-sensitive |
| **Quarantine First** | Move duplicates to `_faber_duplicates_quarantine/` before permanent deletion | Verify online / official docs when version-sensitive |
| **Hardlink Check** | Detect existing hardlinks/symlinks (same inode/file-ID) so deleting one doesn't mislead savings | Verify online / official docs when version-sensitive |
| **Hash Standard** | Use SHA-256 (never MD5/CRC32 alone) for collision-safe equality verification | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Deleting duplicates inside `node_modules`, `.git`, `venv`, or app bundles breaks installed tools.
2. **Avoid:** Matching by filename alone instead of byte size + SHA-256 destroys different versions of `report.pdf`.
3. **Avoid:** Running `rm -rf` or permanent delete without a dry-run preview table and quarantine step.
4. **Avoid:** Ignoring symlink loops that cause infinite directory traversal.

## 7. Pre-Answer Action Checklist

- [ ] Confirm `.git`, `node_modules`, `.venv`, and system dirs are excluded.
- [ ] Verify byte-size pre-filter + SHA-256 hash equality before marking any duplicate.
- [ ] Show total reclaimable MB/GB and exact keep vs remove paths in a preview table.
- [ ] Require explicit user confirmation before moving or deleting any file.
- [ ] Verify zero 0-byte sentinel files are touched.

## 8. Compact Output Template

```markdown
### SHA-256 Duplicate File Audit & Safe Deduplication — Summary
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
- **Related suite router:** Return to `faber-files` when the user's request shifts to another task inside Faber Files.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-file-dedupe` — *"Help me with sha-256 duplicate file audit & safe deduplication. Ask me the quick interactive questions first."*
- `/faber-file-dedupe` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-file-dedupe` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
