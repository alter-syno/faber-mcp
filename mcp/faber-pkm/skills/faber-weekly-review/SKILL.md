---
name: faber-weekly-review
description: Runs a crisp weekly audit of completed wins, stalled commitments, open loops, and top 3 priorities for next week. Part of Faber PKM (Productivity).
---

# 15-Minute Weekly Review & Next-Week Reset (`faber-weekly-review`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Runs a crisp weekly audit of completed wins, stalled commitments, open loops, and top 3 priorities for next week.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for 15-Minute Weekly Review & Next-Week Reset:
1. What you finished this week (rough bullets): ____
2. What slipped or stayed stuck: ____
3. Upcoming deadlines, meetings, or constraints next week: ____
4. Current energy / workload level (light / normal / overloaded): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | What you finished this week (rough bullets) | Required before finalizing | Ask once if missing |
| 2 | What slipped or stayed stuck | Required before finalizing | Ask once if missing |
| 3 | Upcoming deadlines, meetings, or constraints next week | Required before finalizing | Ask once if missing |
| 4 | Current energy / workload level (light / normal / overloaded) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Top-3 Cap** | Lock at most **3 Must-Win Outcomes** for next week — anything beyond 3 goes to Backlog | Verify online / official docs when version-sensitive |
| **Open-Loop Sweep** | Clear Inbox, unread critical emails, pending replies, and calendar conflicts in one pass | Verify online / official docs when version-sensitive |
| **Root-Cause Over Guilt** | For slipped tasks, tag the real reason (`Unclear scope` / `Blocked` / `Overbooked` / `Low priority`) and drop or shrink | Verify online / official docs when version-sensitive |
| **Time Reality Check** | Compare planned hours against actual unbooked calendar hours (leave 20–30% buffer) | Verify online / official docs when version-sensitive |
| **15-Minute Scope** | Keep the review short enough to actually run every Friday or Sunday | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Rolling over the same 12 unfinished tasks week after week without cutting or shrinking them.
2. **Avoid:** Turning a weekly review into a 2-hour journaling exercise that gets skipped.
3. **Avoid:** Listing vague goals ('be more productive') instead of concrete verifiable deliverables.
4. **Avoid:** Ignoring fixed calendar commitments when setting next week's workload.

## 7. Pre-Answer Action Checklist

- [ ] Diagnose why slipped items missed instead of blindly carrying them over.
- [ ] Cap next week's Must-Win Outcomes at 3 concrete deliverables.
- [ ] Check workload realism against calendar commitments + buffer.
- [ ] Include a 5-item Open-Loop Sweep checklist.
- [ ] Output a single ready-to-paste weekly card.

## 8. Compact Output Template

```markdown
### 15-Minute Weekly Review & Next-Week Reset — Summary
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
- `/faber-weekly-review` — *"Help me with 15-minute weekly review & next-week reset. Ask me the quick interactive questions first."*
- `/faber-weekly-review` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-weekly-review` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
