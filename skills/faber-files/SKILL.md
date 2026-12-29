---
name: faber-files
description: Entry point and router for Faber Files (5 specialist skills) — File organization, SHA-256 deduplication, dry-run batch renaming, disk-hog audits, folder cleanup, and safe archive packaging.
---

# Faber Files Router (`faber-files`)

> **Category:** Utilities · **Total Skills:** 6 (1 router + 5 specialists)
> **Standards:** POSIX path hygiene, Windows MAX_PATH (260 chars) & reserved device names (CON/PRN/AUX/NUL), SHA-256 content hashing (FIPS 180-4), ISO 8601 date prefixes (YYYY-MM-DD), ZIP/TAR.GZ archive safety (Zip Slip prevention).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
File organization, SHA-256 deduplication, dry-run batch renaming, disk-hog audits, folder cleanup, and safe archive packaging.

- **Built for:** developers, students, office workers, and creators organizing cluttered local or cloud folders safely.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-file-dedupe` | SHA-256 Duplicate File Audit & Safe Deduplication | Finds exact duplicate files by size pre-filter + SHA-256 hash, previews keep-vs-remove rules, and never deletes without explicit confirmation. |
| `faber-file-rename` | Dry-Run Batch File Renamer & Naming Convention Builder | Designs deterministic, collision-free batch rename rules (ISO dates, zero-padded counters, slug sanitization) with full before/after preview. |
| `faber-disk-audit` | Disk Space Hog Audit & Safe Cleanup Plan | Pinpoints largest folders, build caches, stale installers, and orphaned artifacts with safe vs risky cleanup tiers. |
| `faber-folder-clean` | Cluttered Folder Sorter & Taxonomy Designer | Turns chaotic Downloads, Desktop, or shared drive folders into clean, predictable category trees with dry-run move maps. |
| `faber-archive-zip` | Safe Archive Packaging, Extraction & Zip-Slip Audit | Creates clean, stripped ZIP/TAR.GZ release bundles and safely inspects/extracts untrusted archives against Zip Slip and zip bombs. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-files` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber Files task do you need?
1. `faber-file-dedupe` — SHA-256 Duplicate File Audit & Safe Deduplication
2. `faber-file-rename` — Dry-Run Batch File Renamer & Naming Convention Builder
3. `faber-disk-audit` — Disk Space Hog Audit & Safe Cleanup Plan
4. `faber-folder-clean` — Cluttered Folder Sorter & Taxonomy Designer
5. `faber-archive-zip` — Safe Archive Packaging, Extraction & Zip-Slip Audit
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
- `/faber-files` — *"Help me choose the right Faber Files workflow. Ask me quick interactive questions first."*
- `/faber-file-dedupe` — *"Run sha-256 duplicate file audit & safe deduplication with a dry-run preview first."*
- `/faber-archive-zip` — *"Design safe archive packaging, extraction & zip-slip audit using verified standards."*
