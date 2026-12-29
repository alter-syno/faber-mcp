---
name: faber-book-notes
description: Turns chapter highlights and reading notes into progressive summaries, core arguments, counter-arguments, and actionable takeaways. Part of Faber PKM (Productivity).
---

# Non-Fiction Book & Paper Synthesis Builder (`faber-book-notes`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Turns chapter highlights and reading notes into progressive summaries, core arguments, counter-arguments, and actionable takeaways.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Non-Fiction Book & Paper Synthesis Builder:
1. Book/paper title, author, and your pasted highlights or chapter notes: ____
2. Reading goal (Apply at work / Research citation / Personal growth / Review): ____
3. Output depth (1-page executive brief / Chapter-by-chapter + atomic note split): ____
4. Specific questions you want the book to answer (optional): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Book/paper title, author, and your pasted highlights or chapter notes | Required before finalizing | Ask once if missing |
| 2 | Reading goal (Apply at work / Research citation / Personal growth / Review) | Required before finalizing | Ask once if missing |
| 3 | Output depth (1-page executive brief / Chapter-by-chapter + atomic note split) | Required before finalizing | Ask once if missing |
| 4 | Specific questions you want the book to answer (optional) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Source Fidelity** | Summarize ONLY from user-supplied notes/highlights or verified knowledge — never fabricate quotes or chapter numbers | Verify online / official docs when version-sensitive |
| **3-Layer Synthesis** | 1) Core Thesis (3 lines), 2) Key Frameworks & Evidence, 3) Practical Actions & Skeptical Critique | Verify online / official docs when version-sensitive |
| **Critical Lens** | Include 2–3 real limitations or contexts where the author's advice breaks down | Verify online / official docs when version-sensitive |
| **Quote Hygiene** | Wrap verbatim quotes in `>` blockquotes with exact page/location if provided; tag unverified locations `[VERIFY]` | Verify online / official docs when version-sensitive |
| **Action Extraction** | Convert abstract lessons into ≤ 3 concrete experiments to test this month | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Hallucinating fake quotes or chapter titles when the user only gave a book title.
2. **Avoid:** Writing a generic blurb that reads like Amazon marketing copy.
3. **Avoid:** Listing 30 unprioritized highlights with zero synthesis.
4. **Avoid:** Accepting every claim uncritically without noting evidence strength.

## 7. Pre-Answer Action Checklist

- [ ] Separate verified user highlights from general synthesis clearly.
- [ ] Include zero fabricated quotes or fake page numbers.
- [ ] Extract core thesis, frameworks, limitations, and ≤3 concrete actions.
- [ ] Suggest 3–5 atomic notes to split out if using a PKM vault.
- [ ] Keep length tight and high-signal.

## 8. Compact Output Template

```markdown
### Non-Fiction Book & Paper Synthesis Builder — Summary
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
- `/faber-book-notes` — *"Help me with non-fiction book & paper synthesis builder. Ask me the quick interactive questions first."*
- `/faber-book-notes` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-book-notes` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
