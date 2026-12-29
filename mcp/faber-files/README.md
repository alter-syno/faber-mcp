# Faber Files (`faber-files`)

> **Utilities Suite · 6 Skills** (1 router + 5 specialists)
> File organization, SHA-256 deduplication, dry-run batch renaming, disk-hog audits, folder cleanup, and safe archive packaging.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-files`](./skills/faber-files/SKILL.md) | Faber Files Router | Entry point that routes to the matching specialist skill |
| [`faber-file-dedupe`](./skills/faber-file-dedupe/SKILL.md) | SHA-256 Duplicate File Audit & Safe Deduplication | Finds exact duplicate files by size pre-filter + SHA-256 hash, previews keep-vs-remove rules, and never deletes without explicit confirmation. |
| [`faber-file-rename`](./skills/faber-file-rename/SKILL.md) | Dry-Run Batch File Renamer & Naming Convention Builder | Designs deterministic, collision-free batch rename rules (ISO dates, zero-padded counters, slug sanitization) with full before/after preview. |
| [`faber-disk-audit`](./skills/faber-disk-audit/SKILL.md) | Disk Space Hog Audit & Safe Cleanup Plan | Pinpoints largest folders, build caches, stale installers, and orphaned artifacts with safe vs risky cleanup tiers. |
| [`faber-folder-clean`](./skills/faber-folder-clean/SKILL.md) | Cluttered Folder Sorter & Taxonomy Designer | Turns chaotic Downloads, Desktop, or shared drive folders into clean, predictable category trees with dry-run move maps. |
| [`faber-archive-zip`](./skills/faber-archive-zip/SKILL.md) | Safe Archive Packaging, Extraction & Zip-Slip Audit | Creates clean, stripped ZIP/TAR.GZ release bundles and safely inspects/extracts untrusted archives against Zip Slip and zip bombs. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-files`)
- **Local Installer:** Select `faber-files` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
