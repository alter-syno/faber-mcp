---
name: faber-backup-plan
description: Builds practical, encrypted 3-2-1 backup plans for code, databases, photos, and personal files with scheduled restore tests. Part of Faber Automate (Productivity).
---

# 3-2-1 Automated Backup & Restore-Drill Planner (`faber-backup-plan`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Builds practical, encrypted 3-2-1 backup plans for code, databases, photos, and personal files with scheduled restore tests.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for 3-2-1 Automated Backup & Restore-Drill Planner:
1. What to protect (code repos, databases, photos, docs, whole PC): ____
2. Total data size (GB/TB) & OS: ____
3. Available targets (external drive, NAS, S3/R2/Backblaze B2, Google Drive): ____
4. Recovery target (how much data loss is acceptable: 1 hr / 24 hr / 1 week): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | What to protect (code repos, databases, photos, docs, whole PC) | Required before finalizing | Ask once if missing |
| 2 | Total data size (GB/TB) & OS | Required before finalizing | Ask once if missing |
| 3 | Available targets (external drive, NAS, S3/R2/Backblaze B2, Google Drive) | Required before finalizing | Ask once if missing |
| 4 | Recovery target (how much data loss is acceptable: 1 hr / 24 hr / 1 week) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **3-2-1 Rule** | **3** copies of data, on **2** different media types, with **1** offsite/cloud copy (+ immutable/versioned against ransomware) | Verify online / official docs when version-sensitive |
| **Sync ≠ Backup** | Google Drive/OneDrive/Dropbox sync replicates deletions and ransomware instantly — use versioned snapshots (`restic`, `borg`, `rclone` + versioning) | Verify online / official docs when version-sensitive |
| **Client-Side Encryption** | Encrypt backups before uploading offsite and store the recovery key in a separate password manager + printed sheet | Verify online / official docs when version-sensitive |
| **Retention Policy** | GFS rotation: e.g. 7 daily, 4 weekly, 6 monthly snapshots | Verify online / official docs when version-sensitive |
| **Restore Drill** | An untested backup is NOT a backup — schedule a quarterly 10-minute restore test to a temp folder | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Assuming RAID or cloud-folder sync protects against accidental deletion or ransomware.
2. **Avoid:** Storing the encryption passphrase ONLY inside the same drive being backed up.
3. **Avoid:** Backing up `node_modules`, cache folders, and temp builds (wasting 80% of storage quota).
4. **Avoid:** Never running a single test restore until an actual disk failure hits.

## 7. Pre-Answer Action Checklist

- [ ] Verify 3 copies, 2 media, 1 offsite + versioning/immutability.
- [ ] Exclude rebuildable caches/artifacts to keep backup fast and cheap.
- [ ] Verify encryption key is backed up separately from the backup archive.
- [ ] Define exact retention schedule and failure alerting.
- [ ] Include a concrete 5-step restore verification drill.

## 8. Compact Output Template

```markdown
### 3-2-1 Automated Backup & Restore-Drill Planner — Summary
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
- **Related suite router:** Return to `faber-automate` when the user's request shifts to another task inside Faber Automate.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-backup-plan` — *"Help me with 3-2-1 automated backup & restore-drill planner. Ask me the quick interactive questions first."*
- `/faber-backup-plan` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-backup-plan` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
