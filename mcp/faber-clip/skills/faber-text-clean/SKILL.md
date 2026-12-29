---
name: faber-text-clean
description: Repairs broken PDF line-wraps, smart quotes, zero-width characters, weird indentation, and messy web/email pastes cleanly. Part of Faber Clip (Utilities).
---

# Paste Cleaner, Unicode Normalizer & Formatting Repair (`faber-text-clean`)

> **Suite:** Faber Clip · **Category:** Utilities · **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Repairs broken PDF line-wraps, smart quotes, zero-width characters, weird indentation, and messy web/email pastes cleanly.

- **Target audience:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Paste Cleaner, Unicode Normalizer & Formatting Repair:
1. Pasted raw text: ____
2. Target destination (Code / Markdown / Plain text / Email / CSV): ____
3. Preserve paragraph breaks & lists? (Yes / No): ____
4. Convert smart quotes/dashes to ASCII? (Yes / No): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Pasted raw text | Required before finalizing | Ask once if missing |
| 2 | Target destination (Code / Markdown / Plain text / Email / CSV) | Required before finalizing | Ask once if missing |
| 3 | Preserve paragraph breaks & lists? (Yes / No) | Required before finalizing | Ask once if missing |
| 4 | Convert smart quotes/dashes to ASCII? (Yes / No) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Invisible Char Strip** | Remove zero-width spaces (`U+200B`), BOM (`U+FEFF`), soft hyphens (`U+00AD`), and NBSP (`U+00A0`) in code/config | Verify online / official docs when version-sensitive |
| **PDF Line-Wrap Fix** | Rejoin mid-sentence hard line breaks while preserving true paragraph breaks, headings, and bullet lists | Verify online / official docs when version-sensitive |
| **Unicode NFC** | Normalize combining accents to NFC so filenames/text compare cleanly across macOS and Windows | Verify online / official docs when version-sensitive |
| **ASCII Quotes for Code** | Convert curly quotes `“ ” ‘ ’` and em-dashes `—` to straight ASCII inside code/JSON/shell | Verify online / official docs when version-sensitive |
| **Zero Meaning Drift** | Clean formatting ONLY — never rewrite or alter the author's wording or numbers | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Pasting curly quotes `“` or NBSP `U+00A0` into JSON/shell/SQL and causing cryptic syntax errors.
2. **Avoid:** Flattening all newlines indiscriminately and destroying bullet lists or code blocks.
3. **Avoid:** Silently rephrasing text when the user only asked to clean formatting.
4. **Avoid:** Leaving hyphenated PDF line breaks (`impor-\ntant`) as `impor- tant` instead of `important`.

## 7. Pre-Answer Action Checklist

- [ ] Verify zero meaning, numbers, or names were altered.
- [ ] Strip invisible zero-width chars, BOM, and stray NBSPs.
- [ ] Repair broken mid-sentence wraps while keeping headings/lists intact.
- [ ] Convert curly quotes to straight ASCII if targeting code/data.
- [ ] Report a 1-line summary of exact character classes cleaned.

## 8. Compact Output Template

```markdown
### Paste Cleaner, Unicode Normalizer & Formatting Repair — Summary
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
- `/faber-text-clean` — *"Help me with paste cleaner, unicode normalizer & formatting repair. Ask me the quick interactive questions first."*
- `/faber-text-clean` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-text-clean` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
