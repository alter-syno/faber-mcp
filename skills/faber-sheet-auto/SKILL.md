---
name: faber-sheet-auto
description: Writes fast, batch-read/write Google Apps Script and Excel automation without hitting 6-minute execution timeouts or quota walls. Part of Faber Automate (Productivity).
---

# Google Sheets Apps Script & Excel Automation Builder (`faber-sheet-auto`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Writes fast, batch-read/write Google Apps Script and Excel automation without hitting 6-minute execution timeouts or quota walls.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Google Sheets Apps Script & Excel Automation Builder:
1. Platform (Google Sheets Apps Script / Excel Power Automate / Office Scripts): ____
2. Sheet tabs, header columns, and exact automation rule: ____
3. Trigger (onEdit / time-driven / form submit / custom menu button): ____
4. Approximate row count: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Platform (Google Sheets Apps Script / Excel Power Automate / Office Scripts) | Required before finalizing | Ask once if missing |
| 2 | Sheet tabs, header columns, and exact automation rule | Required before finalizing | Ask once if missing |
| 3 | Trigger (onEdit / time-driven / form submit / custom menu button) | Required before finalizing | Ask once if missing |
| 4 | Approximate row count | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Batch I/O Always** | Call `getValues()` ONCE into memory, process in JS arrays, then `setValues()` ONCE (100× faster than `getValue()` in loops) | Verify online / official docs when version-sensitive |
| **LockService** | Wrap concurrent form-submit/edit handlers with `LockService.getScriptLock()` to prevent race overwrites | Verify online / official docs when version-sensitive |
| **Simple vs Installable** | Simple `onEdit(e)` CANNOT call external APIs (`UrlFetchApp`) or send email — use an **Installable Trigger** | Verify online / official docs when version-sensitive |
| **6-Min Timeout Guard** | Apps Script consumer limit is ~6 minutes/run `[VERIFY]`; chunk large jobs with `PropertiesService` | Verify online / official docs when version-sensitive |
| **Secret Storage** | Store API keys in `PropertiesService.getScriptProperties()`, NEVER hardcoded in script source | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Calling `sheet.getRange(i, 1).getValue()` inside a 2,000-row `for` loop (hits 6-minute timeout!).
2. **Avoid:** Trying to call `MailApp` or `UrlFetchApp` inside a simple `onEdit` trigger (silently fails with permission error).
3. **Avoid:** Hardcoding column numbers (`col 4`) that break the moment someone inserts a column (resolve by header name).
4. **Avoid:** Forgetting `SpreadsheetApp.flush()` or `LockService` on concurrent form submissions.

## 7. Pre-Answer Action Checklist

- [ ] Use single batch `getValues()` / `setValues()` — zero cell-by-cell loops.
- [ ] Resolve columns by header name rather than fragile magic indices.
- [ ] Use `LockService` for concurrent triggers and `PropertiesService` for secrets.
- [ ] Specify whether a Simple or Installable trigger is required.
- [ ] Include a dry-run/test function before enabling live triggers.

## 8. Compact Output Template

```markdown
### Google Sheets Apps Script & Excel Automation Builder — Summary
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
- `/faber-sheet-auto` — *"Help me with google sheets apps script & excel automation builder. Ask me the quick interactive questions first."*
- `/faber-sheet-auto` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-sheet-auto` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
