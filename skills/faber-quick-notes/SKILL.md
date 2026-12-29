---
name: faber-quick-notes
description: Turns messy brain-dumps, voice-note transcripts, or fragmented chat snippets into clean, action-ready Markdown notes without inventing details. Part of Faber Clip (Utilities).
---

# Scratchpad-to-Structured-Note Capture Converter (`faber-quick-notes`)

> **Suite:** Faber Clip · **Category:** Utilities · **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Turns messy brain-dumps, voice-note transcripts, or fragmented chat snippets into clean, action-ready Markdown notes without inventing details.

- **Target audience:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Scratchpad-to-Structured-Note Capture Converter:
1. Raw brain-dump, transcript, or rough bullets: ____
2. Output format (Action list / Structured Markdown / Decision brief / Obsidian note): ____
3. Keep original phrasing or tighten? (Tighten / Preserve verbatim): ____
4. Tags or project folder (optional): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Raw brain-dump, transcript, or rough bullets | Required before finalizing | Ask once if missing |
| 2 | Output format (Action list / Structured Markdown / Decision brief / Obsidian note) | Required before finalizing | Ask once if missing |
| 3 | Keep original phrasing or tighten? (Tighten / Preserve verbatim) | Required before finalizing | Ask once if missing |
| 4 | Tags or project folder (optional) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Zero Invention** | Every fact, date, owner, and number must come strictly from the user's raw note — tag gaps as `[TBD]` | Verify online / official docs when version-sensitive |
| **3-Part Structure** | Group cleanly into **Summary (1–2 lines)**, **Key Points / Decisions**, and **Action Items (`- [ ]`)** | Verify online / official docs when version-sensitive |
| **Preserve Exact Terms** | Keep exact proper nouns, URLs, error codes, and numeric figures untouched | Verify online / official docs when version-sensitive |
| **Frontmatter Option** | Add clean YAML frontmatter (`date`, `tags`, `status`) when targeting Obsidian/PKM | Verify online / official docs when version-sensitive |
| **Compact Output** | Eliminate verbal filler (`um`, `like`, repeated false starts) from voice transcripts | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Inventing deadlines, assignees, or conclusions that were never in the raw brain-dump.
2. **Avoid:** Turning a 6-line quick note into a bloated 2-page corporate memo.
3. **Avoid:** Dropping a critical number, URL, or caveat buried at the end of a messy paragraph.
4. **Avoid:** Merging two distinct open questions into a fake decided action.

## 7. Pre-Answer Action Checklist

- [ ] Verify 100% of facts/dates/names trace directly to the user's input.
- [ ] Mark missing owners or due dates explicitly as `[TBD]`.
- [ ] Separate confirmed decisions from open questions.
- [ ] Strip transcript filler while keeping technical terms exact.
- [ ] Keep output scannable in under 20 seconds.

## 8. Compact Output Template

```markdown
### Scratchpad-to-Structured-Note Capture Converter — Summary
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
- **Related suite router:** Return to `faber-clip` when the user's request shifts to another task inside Faber Clip.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-quick-notes` — *"Help me with scratchpad-to-structured-note capture converter. Ask me the quick interactive questions first."*
- `/faber-quick-notes` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-quick-notes` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
