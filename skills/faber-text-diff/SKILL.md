---
name: faber-text-diff
description: Compares two versions of code, configs, policies, or drafts, highlighting exact semantic changes while ignoring noise. Part of Faber Clip (Utilities).
---

# Precision Text, Config & Contract Diff Analyzer (`faber-text-diff`)

> **Suite:** Faber Clip · **Category:** Utilities · **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Compares two versions of code, configs, policies, or drafts, highlighting exact semantic changes while ignoring noise.

- **Target audience:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Precision Text, Config & Contract Diff Analyzer:
1. Version A (original / baseline): ____
2. Version B (revised / candidate): ____
3. Diff mode (exact character / semantic meaning / config keys / legal clause changes): ____
4. Ignore whitespace or line-ending differences? (Yes / No): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Version A (original / baseline) | Required before finalizing | Ask once if missing |
| 2 | Version B (revised / candidate) | Required before finalizing | Ask once if missing |
| 3 | Diff mode (exact character / semantic meaning / config keys / legal clause changes) | Required before finalizing | Ask once if missing |
| 4 | Ignore whitespace or line-ending differences? (Yes / No) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Signal Over Noise** | Separate cosmetic edits (whitespace, formatting, reordered keys) from substantive behavioral or numeric changes | Verify online / official docs when version-sensitive |
| **Unified Context** | Show exact `--- A` / `+++ B` hunks with 3 lines of surrounding context | Verify online / official docs when version-sensitive |
| **Risk Flagging** | Elevate silent breaking changes (changed defaults, removed clauses, flipped booleans, shifted numbers) to the top | Verify online / official docs when version-sensitive |
| **Exact Counts** | Report `+added / -removed / ~modified` counts accurately — never estimate | Verify online / official docs when version-sensitive |
| **Line-Ending Check** | Flag CRLF vs LF or invisible Unicode diffs when two lines look visually identical | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Summarizing a diff vaguely ('some minor wording updates') and missing a flipped `not` or changed fee/timeout.
2. **Avoid:** Drowning the user in 200 lines of formatting diff when only 2 logic lines changed.
3. **Avoid:** Confusing which version is Base (A) vs New (B) and inverting added/removed.
4. **Avoid:** Missing trailing-space or homoglyph character differences.

## 7. Pre-Answer Action Checklist

- [ ] Confirm A (before) vs B (after) direction explicitly.
- [ ] Surface every changed number, date, boolean, or obligation in a top summary table.
- [ ] Separate formatting/whitespace noise from semantic changes.
- [ ] Verify exact line/hunk accuracy against both provided texts.
- [ ] Highlight any risky removals or silent default shifts.

## 8. Compact Output Template

```markdown
### Precision Text, Config & Contract Diff Analyzer — Summary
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
- `/faber-text-diff` — *"Help me with precision text, config & contract diff analyzer. Ask me the quick interactive questions first."*
- `/faber-text-diff` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-text-diff` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
