---
name: faber-note-atomic
description: Distills raw highlights or concepts into self-contained, single-idea atomic notes with clear titles, claims, evidence, and wikilinks. Part of Faber PKM (Productivity).
---

# Atomic Zettelkasten Note Writer (`faber-note-atomic`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Distills raw highlights or concepts into self-contained, single-idea atomic notes with clear titles, claims, evidence, and wikilinks.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Atomic Zettelkasten Note Writer:
1. Raw source excerpt, highlight, or idea: ____
2. Vault tool (Obsidian / Logseq / Notion / plain Markdown): ____
3. Existing related notes/MOCs to link (optional): ____
4. YAML frontmatter fields preferred (tags, source, date): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Raw source excerpt, highlight, or idea | Required before finalizing | Ask once if missing |
| 2 | Vault tool (Obsidian / Logseq / Notion / plain Markdown) | Required before finalizing | Ask once if missing |
| 3 | Existing related notes/MOCs to link (optional) | Required before finalizing | Ask once if missing |
| 4 | YAML frontmatter fields preferred (tags, source, date) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **One Idea Per Note** | Each note expresses ONE claim or concept that makes sense standalone in 150–300 words | Verify online / official docs when version-sensitive |
| **Claim-Based Title** | Prefer declarative titles (`Spaced repetition beats massed cramming`) over vague nouns (`Studying`) | Verify online / official docs when version-sensitive |
| **Own Words + Source** | Paraphrase in clear plain language and keep an explicit `source:` citation so quotes never blur with commentary | Verify online / official docs when version-sensitive |
| **Meaningful Links** | Add 2–5 typed links (`Supports`, `Contradicts`, `Example of`, `Parent MOC`) — avoid link spam | Verify online / official docs when version-sensitive |
| **Zero Orphan Policy** | Attach every atomic note to at least one Map of Content (MOC) or hub note | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Copy-pasting 1,000 words of raw article text and calling it an 'atomic note'.
2. **Avoid:** Using vague titles like `Notes 1` or `Productivity` that never resurface in search.
3. **Avoid:** Over-tagging with 15 redundant tags instead of 2–3 functional tags + links.
4. **Avoid:** Inventing citations or page numbers not present in the source.

## 7. Pre-Answer Action Checklist

- [ ] Verify the note covers one clear, self-contained idea.
- [ ] Use a specific, searchable title.
- [ ] Cite exact source cleanly without fabricating metadata.
- [ ] Include 2–5 purposeful wikilinks or MOC connections.
- [ ] Keep body crisp and scannable (under ~300 words).

## 8. Compact Output Template

```markdown
### Atomic Zettelkasten Note Writer — Summary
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
- `/faber-note-atomic` — *"Help me with atomic zettelkasten note writer. Ask me the quick interactive questions first."*
- `/faber-note-atomic` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-note-atomic` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
