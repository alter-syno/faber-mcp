---
name: faber-read-queue
description: Prunes bloated bookmark/read-it-later lists into a lean active queue ranked by immediate utility, relevance, and time-to-value. Part of Faber PKM (Productivity).
---

# Anti-Hoarding Reading & Learning Queue Curator (`faber-read-queue`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Prunes bloated bookmark/read-it-later lists into a lean active queue ranked by immediate utility, relevance, and time-to-value.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Anti-Hoarding Reading & Learning Queue Curator:
1. Pasted list of articles, books, courses, or videos: ____
2. Current top 1–2 active projects or goals: ____
3. Weekly reading/watching time budget: ____
4. Archive/delete policy for stale items: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Pasted list of articles, books, courses, or videos | Required before finalizing | Ask once if missing |
| 2 | Current top 1–2 active projects or goals | Required before finalizing | Ask once if missing |
| 3 | Weekly reading/watching time budget | Required before finalizing | Ask once if missing |
| 4 | Archive/delete policy for stale items | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Active Cap** | Keep at most **5 Active** items (1 book + 4 articles/videos); everything else goes to `Someday` or `Archive` | Verify online / official docs when version-sensitive |
| **Just-In-Time Filter** | Prioritize material that unblocks a project in the next 30 days over 'just-in-case' hoarding | Verify online / official docs when version-sensitive |
| **Time-to-Value Score** | Rank by `(Relevance to Active Goal × Depth) / Time Required` | Verify online / official docs when version-sensitive |
| **90-Day Sunset** | Auto-archive unread links older than 90 days unless tied to an active project | Verify online / official docs when version-sensitive |
| **Output Trigger** | Attach a 1-line reason ('Read this to decide X') to every kept item | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Keeping 200 unread bookmarks 'just in case' and creating guilt instead of learning.
2. **Avoid:** Starting 5 overlapping tutorials on the same topic instead of building with 1.
3. **Avoid:** Ranking long 12-hour courses ahead of a 15-minute official doc that solves today's blocker.
4. **Avoid:** Adding more recommendations when the user asked to prune.

## 7. Pre-Answer Action Checklist

- [ ] Cap the active queue at ≤5 items matched to current goals.
- [ ] Assign each item a bucket: `Read Now`, `Skim`, `Someday`, or `Drop`.
- [ ] Estimate total reading time against the user's weekly budget.
- [ ] Include a concrete 1-line 'why now' for every `Read Now` item.
- [ ] Eliminate duplicate/overlapping resources.

## 8. Compact Output Template

```markdown
### Anti-Hoarding Reading & Learning Queue Curator — Summary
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
- **Related suite router:** Return to `faber-pkm` when the user's request shifts to another task inside Faber PKM.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-read-queue` — *"Help me with anti-hoarding reading & learning queue curator. Ask me the quick interactive questions first."*
- `/faber-read-queue` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-read-queue` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
