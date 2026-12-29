---
name: faber-disk-audit
description: Pinpoints largest folders, build caches, stale installers, and orphaned artifacts with safe vs risky cleanup tiers. Part of Faber Files (Utilities).
---

# Disk Space Hog Audit & Safe Cleanup Plan (`faber-disk-audit`)

> **Suite:** Faber Files · **Category:** Utilities · **Standards:** POSIX path hygiene, Windows MAX_PATH (260 chars) & reserved device names (CON/PRN/AUX/NUL), SHA-256 content hashing (FIPS 180-4), ISO 8601 date prefixes (YYYY-MM-DD), ZIP/TAR.GZ archive safety (Zip Slip prevention).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Pinpoints largest folders, build caches, stale installers, and orphaned artifacts with safe vs risky cleanup tiers.

- **Target audience:** developers, students, office workers, and creators organizing cluttered local or cloud folders safely.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Disk Space Hog Audit & Safe Cleanup Plan:
1. Drive or root path to audit (e.g. C:\, ~/, project repo): ____
2. OS (Windows / macOS / Linux): ____
3. Developer tools installed (Docker, Node/Bun, Python, Rust, Android Studio): ____
4. Minimum size threshold to report (e.g. >100 MB): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Drive or root path to audit (e.g. C:\, ~/, project repo) | Required before finalizing | Ask once if missing |
| 2 | OS (Windows / macOS / Linux) | Required before finalizing | Ask once if missing |
| 3 | Developer tools installed (Docker, Node/Bun, Python, Rust, Android Studio) | Required before finalizing | Ask once if missing |
| 4 | Minimum size threshold to report (e.g. >100 MB) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Safe Cache Tier** | Safe to purge: `target/`, `node_modules/`, `.next/`, `__pycache__/`, `pip/npm/bun` caches, old `.exe/.dmg` installers | Verify online / official docs when version-sensitive |
| **Caution Tier** | Inspect first: Docker volumes (`docker system df`), Android AVDs, WSL `.vhdx` compaction, `hiberfil.sys` | Verify online / official docs when version-sensitive |
| **Never Touch Tier** | System32, `/usr`, active DB data dirs, `.git/objects`, user documents/photos | Verify online / official docs when version-sensitive |
| **Size Units** | Report consistently in binary GiB/MiB or decimal GB/MB — state which unit is used | Verify online / official docs when version-sensitive |
| **Reclaim Estimate** | Sort offenders descending by size with exact command to inspect before deleting | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Running `docker system prune --volumes` blindly and wiping local database volumes.
2. **Avoid:** Deleting `.git` or active virtualenvs mid-project without verifying git push status.
3. **Avoid:** Ignoring hidden folders (`AppData\Local`, `~/.cache`, `~/Library/Caches`) where 60%+ of bloat lives.
4. **Avoid:** Confusing sparse/virtual disk allocation with actual reclaimable space.

## 7. Pre-Answer Action Checklist

- [ ] Separate findings into Safe-to-Clean, Inspect-First, and Do-Not-Delete tiers.
- [ ] Verify git working tree / remote sync before removing project build directories.
- [ ] Show exact reclaimable size per item before proposing cleanup commands.
- [ ] Provide read-only inspection commands first (`du`, `Get-ChildItem`, `docker system df`).
- [ ] Confirm user approval before running any destructive cleanup command.

## 8. Compact Output Template

```markdown
### Disk Space Hog Audit & Safe Cleanup Plan — Summary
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
- `/faber-disk-audit` — *"Help me with disk space hog audit & safe cleanup plan. Ask me the quick interactive questions first."*
- `/faber-disk-audit` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-disk-audit` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
