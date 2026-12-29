---
name: faber-pkm
description: Entry point and router for Faber PKM (10 specialist skills) — Second-brain & personal knowledge management: atomic notes, vault architecture, book/podcast synthesis, decision logs, weekly reviews, OKRs, reading queues, flashcards, and knowledge-gap audits.
---

# Faber PKM Router (`faber-pkm`)

> **Category:** Productivity · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
Second-brain & personal knowledge management: atomic notes, vault architecture, book/podcast synthesis, decision logs, weekly reviews, OKRs, reading queues, flashcards, and knowledge-gap audits.

- **Built for:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-note-atomic` | Atomic Zettelkasten Note Writer | Distills raw highlights or concepts into self-contained, single-idea atomic notes with clear titles, claims, evidence, and wikilinks. |
| `faber-vault-map` | PKM Vault Architecture & Map of Content (MOC) Designer | Designs simple, maintainable folder + tag + MOC architectures for Obsidian, Notion, or Markdown vaults without over-engineering. |
| `faber-book-notes` | Non-Fiction Book & Paper Synthesis Builder | Turns chapter highlights and reading notes into progressive summaries, core arguments, counter-arguments, and actionable takeaways. |
| `faber-podcast-notes` | Podcast, Lecture & Video Transcript Synthesizer | Extracts timestamped takeaways, frameworks, tools mentioned, and follow-up questions from long audio/video transcripts. |
| `faber-decision-log` | Structured Decision Log & ADR Writer | Documents high-stakes personal, product, or technical decisions with options, trade-offs, assumptions, and review dates to prevent hindsight bias. |
| `faber-weekly-review` | 15-Minute Weekly Review & Next-Week Reset | Runs a crisp weekly audit of completed wins, stalled commitments, open loops, and top 3 priorities for next week. |
| `faber-goal-okr` | Measurable OKR & Quarterly Milestone Planner | Translates ambitious goals into crisp Objectives, quantifiable Key Results (with baselines & targets), and weekly leading indicators. |
| `faber-read-queue` | Anti-Hoarding Reading & Learning Queue Curator | Prunes bloated bookmark/read-it-later lists into a lean active queue ranked by immediate utility, relevance, and time-to-value. |
| `faber-flashcards` | Spaced-Repetition Flashcard Designer (Anki / SuperMemo) | Transforms study notes or documentation into high-retention, atomic Q&A and cloze flashcards following SuperMemo 20 Rules. |
| `faber-knowledge-gap` | Skill & Knowledge-Gap Diagnostic Mapper | Audits what you know vs what you actually need for a target role, project, or exam and builds a minimal, prerequisite-ordered learning map. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-pkm` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber PKM task do you need?
1. `faber-note-atomic` — Atomic Zettelkasten Note Writer
2. `faber-vault-map` — PKM Vault Architecture & Map of Content (MOC) Designer
3. `faber-book-notes` — Non-Fiction Book & Paper Synthesis Builder
4. `faber-podcast-notes` — Podcast, Lecture & Video Transcript Synthesizer
5. `faber-decision-log` — Structured Decision Log & ADR Writer
6. `faber-weekly-review` — 15-Minute Weekly Review & Next-Week Reset
7. `faber-goal-okr` — Measurable OKR & Quarterly Milestone Planner
8. `faber-read-queue` — Anti-Hoarding Reading & Learning Queue Curator
9. `faber-flashcards` — Spaced-Repetition Flashcard Designer (Anki / SuperMemo)
10. `faber-knowledge-gap` — Skill & Knowledge-Gap Diagnostic Mapper
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-pkm` — *"Help me choose the right Faber PKM workflow. Ask me quick interactive questions first."*
- `/faber-note-atomic` — *"Run atomic zettelkasten note writer with a dry-run preview first."*
- `/faber-knowledge-gap` — *"Design skill & knowledge-gap diagnostic mapper using verified standards."*
