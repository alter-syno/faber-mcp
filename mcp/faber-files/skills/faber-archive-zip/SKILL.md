---
name: faber-archive-zip
description: Creates clean, stripped ZIP/TAR.GZ release bundles and safely inspects/extracts untrusted archives against Zip Slip and zip bombs. Part of Faber Files (Utilities).
---

# Safe Archive Packaging, Extraction & Zip-Slip Audit (`faber-archive-zip`)

> **Suite:** Faber Files · **Category:** Utilities · **Standards:** POSIX path hygiene, Windows MAX_PATH (260 chars) & reserved device names (CON/PRN/AUX/NUL), SHA-256 content hashing (FIPS 180-4), ISO 8601 date prefixes (YYYY-MM-DD), ZIP/TAR.GZ archive safety (Zip Slip prevention).
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Creates clean, stripped ZIP/TAR.GZ release bundles and safely inspects/extracts untrusted archives against Zip Slip and zip bombs.

- **Target audience:** developers, students, office workers, and creators organizing cluttered local or cloud folders safely.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Safe Archive Packaging, Extraction & Zip-Slip Audit:
1. Operation (Create archive / Inspect / Extract safely): ____
2. Source path or archive file: ____
3. Format (ZIP / TAR.GZ / 7z) & target OS: ____
4. Exclusions (e.g. .git, .env, node_modules, __pycache__): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Operation (Create archive / Inspect / Extract safely) | Required before finalizing | Ask once if missing |
| 2 | Source path or archive file | Required before finalizing | Ask once if missing |
| 3 | Format (ZIP / TAR.GZ / 7z) & target OS | Required before finalizing | Ask once if missing |
| 4 | Exclusions (e.g. .git, .env, node_modules, __pycache__) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Zip Slip Check** | Reject any archive entry containing `..`, leading `/`, or Windows drive letters (`C:`) | Verify online / official docs when version-sensitive |
| **Zip Bomb Guard** | Check uncompressed-to-compressed ratio (>100:1 or >2 GB unexpected expansion = abort & inspect) | Verify online / official docs when version-sensitive |
| **Secret Exclusion** | Always exclude `.env*`, `*.pem`, `*.key`, `id_rsa`, `.git/`, `node_modules/` when packaging code | Verify online / official docs when version-sensitive |
| **Single Root Folder** | Wrap archive contents in one top-level folder (`project-v1.0/`) to prevent tar-bomb extraction | Verify online / official docs when version-sensitive |
| **Checksum File** | Generate a companion `.sha256` file for release/handoff archives | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Zipping `.env` or `.git/` with credentials inside a client handoff archive.
2. **Avoid:** Extracting an untrusted archive directly into the current working directory (tar bomb / path traversal).
3. **Avoid:** Using Windows backslash `\` separators inside cross-platform ZIP entries (breaks macOS/Linux unzip).
4. **Avoid:** Compressing already-compressed media (`.mp4`, `.jpg`, `.zip`) at level 9, wasting CPU for <1% gain.

## 7. Pre-Answer Action Checklist

- [ ] Verify zero `.env`, private key, or secret files are included in outbound archives.
- [ ] Validate all entry paths against Zip Slip traversal before extraction.
- [ ] Check uncompressed total size before extracting unknown archives.
- [ ] Use forward-slash `/` paths inside cross-platform ZIPs.
- [ ] Emit a SHA-256 checksum for verification after transfer.

## 8. Compact Output Template

```markdown
### Safe Archive Packaging, Extraction & Zip-Slip Audit — Summary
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
- `/faber-archive-zip` — *"Help me with safe archive packaging, extraction & zip-slip audit. Ask me the quick interactive questions first."*
- `/faber-archive-zip` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-archive-zip` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
