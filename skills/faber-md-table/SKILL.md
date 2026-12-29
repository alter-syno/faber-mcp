---
name: faber-md-table
description: Turns messy lists, pasted spreadsheets, or JSON arrays into crisp, aligned GitHub-Flavored Markdown tables with proper escaping. Part of Faber Convert (Utilities).
---

# Markdown Table Builder, Formatter & Data Cleaner (`faber-md-table`)

> **Suite:** Faber Convert · **Category:** Utilities · **Standards:** RFC 8259 (JSON), RFC 4180 (CSV), YAML 1.2 (avoid YAML 1.1 Norway problem), TOML 1.0, GFM Tables, ECMAScript/PCRE2/RE2 Regex, Vixie 5-field Cron & IANA TZDB.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Turns messy lists, pasted spreadsheets, or JSON arrays into crisp, aligned GitHub-Flavored Markdown tables with proper escaping.

- **Target audience:** developers, analysts, sysadmins, and operations staff converting data formats, regexes, crons, and timezones without subtle bugs.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Markdown Table Builder, Formatter & Data Cleaner:
1. Raw input data (CSV / JSON / pasted text / bullet list): ____
2. Column alignment (left / center / right for numbers): ____
3. Sort or filter criteria (optional): ____
4. Max column width or truncation preference: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Raw input data (CSV / JSON / pasted text / bullet list) | Required before finalizing | Ask once if missing |
| 2 | Column alignment (left / center / right for numbers) | Required before finalizing | Ask once if missing |
| 3 | Sort or filter criteria (optional) | Required before finalizing | Ask once if missing |
| 4 | Max column width or truncation preference | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **GFM Spec** | Header row + delimiter row (`:---`, `:---:`, `---:`) with matching column count on every row | Verify online / official docs when version-sensitive |
| **Pipe Escaping** | Escape literal `|` inside cells as `\|` and replace raw newlines with `<br>` | Verify online / official docs when version-sensitive |
| **Numeric Alignment** | Right-align (`---:`) numbers, currency, and percentages; left-align text; center short badges | Verify online / official docs when version-sensitive |
| **Empty Cells** | Use `—` or empty space cleanly; never shift columns on missing values | Verify online / official docs when version-sensitive |
| **Readability Cap** | If table exceeds 7–8 wide columns, propose splitting or transposing for mobile readability | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Leaving unescaped `|` characters in regexes or shell commands inside table cells, breaking column count.
2. **Avoid:** Pasting multi-line cells verbatim and breaking the Markdown table block.
3. **Avoid:** Mixing inconsistent units or decimal places in numeric columns.
4. **Avoid:** Generating a 15-column horizontal scroll wall when a compact grouped table is clearer.

## 7. Pre-Answer Action Checklist

- [ ] Verify every row has the exact same pipe/column count as the header.
- [ ] Escape all literal pipes `|` and remove raw line breaks inside cells.
- [ ] Right-align numeric columns and verify consistent units/decimals.
- [ ] Confirm no raw data rows were dropped or hallucinated.
- [ ] Render cleanly in GitHub, Notion, Obsidian, and VS Code Markdown preview.

## 8. Compact Output Template

```markdown
### Markdown Table Builder, Formatter & Data Cleaner — Summary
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
- **Related suite router:** Return to `faber-convert` when the user's request shifts to another task inside Faber Convert.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-md-table` — *"Help me with markdown table builder, formatter & data cleaner. Ask me the quick interactive questions first."*
- `/faber-md-table` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-md-table` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
