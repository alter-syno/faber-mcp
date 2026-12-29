---
name: faber-snip-save
description: Organizes repeatable commands, code blocks, email replies, and AI prompts with clean placeholders, tags, and instant retrieval. Part of Faber Clip (Utilities).
---

# Reusable Snippet & Prompt Template Vault (`faber-snip-save`)

> **Suite:** Faber Clip · **Category:** Utilities · **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Organizes repeatable commands, code blocks, email replies, and AI prompts with clean placeholders, tags, and instant retrieval.

- **Target audience:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Reusable Snippet & Prompt Template Vault:
1. Action (Save new snippet / Refactor existing / Design vault taxonomy): ____
2. Snippet content or workflow: ____
3. Target editor/tool (VS Code / Raycast / Espanso / Obsidian / Markdown): ____
4. Dynamic placeholders needed (e.g. `{{date}}`, `{{project}}`): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Action (Save new snippet / Refactor existing / Design vault taxonomy) | Required before finalizing | Ask once if missing |
| 2 | Snippet content or workflow | Required before finalizing | Ask once if missing |
| 3 | Target editor/tool (VS Code / Raycast / Espanso / Obsidian / Markdown) | Required before finalizing | Ask once if missing |
| 4 | Dynamic placeholders needed (e.g. `{{date}}`, `{{project}}`) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Trigger Hygiene** | Prefix text-expander triggers with `;` or `:` (e.g. `;sig`, `;sql`) so they never fire mid-word | Verify online / official docs when version-sensitive |
| **Zero Secrets** | Never store raw API keys, passwords, or tokens inside synced snippet files — use env placeholders | Verify online / official docs when version-sensitive |
| **Placeholder Syntax** | Use native editor syntax (`$1`, `${2:default}` for VS Code; `{{var}}` for templates) | Verify online / official docs when version-sensitive |
| **1-Line Description** | Tag every snippet with category, trigger, and 1-line purpose for fast fuzzy search | Verify online / official docs when version-sensitive |
| **Versionable Format** | Store snippets in plain JSON/YAML/Markdown so they sync cleanly across machines | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Choosing common English words (`addr`, `sig`) as expander triggers that misfire during normal typing.
2. **Avoid:** Hardcoding personal tokens or customer data into shared team snippets.
3. **Avoid:** Creating 80 one-off snippets instead of 15 parameterized templates.
4. **Avoid:** Breaking JSON escaping inside VS Code `.code-snippets` files.

## 7. Pre-Answer Action Checklist

- [ ] Verify zero raw secrets or personal credentials appear in the snippet.
- [ ] Confirm trigger prefix cannot collide with normal words.
- [ ] Validate JSON/YAML syntax if targeting VS Code, Espanso, or Raycast.
- [ ] Include clear placeholder defaults and tab-stops.
- [ ] Keep each snippet concise and ready to paste verbatim.

## 8. Compact Output Template

```markdown
### Reusable Snippet & Prompt Template Vault — Summary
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
- `/faber-snip-save` — *"Help me with reusable snippet & prompt template vault. Ask me the quick interactive questions first."*
- `/faber-snip-save` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-snip-save` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
