# Faber PKM (`faber-pkm`)

> **Productivity Suite · 11 Skills** (1 router + 10 specialists)
> Second-brain & personal knowledge management: atomic notes, vault architecture, book/podcast synthesis, decision logs, weekly reviews, OKRs, reading queues, flashcards, and knowledge-gap audits.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-pkm`](./skills/faber-pkm/SKILL.md) | Faber PKM Router | Entry point that routes to the matching specialist skill |
| [`faber-note-atomic`](./skills/faber-note-atomic/SKILL.md) | Atomic Zettelkasten Note Writer | Distills raw highlights or concepts into self-contained, single-idea atomic notes with clear titles, claims, evidence, and wikilinks. |
| [`faber-vault-map`](./skills/faber-vault-map/SKILL.md) | PKM Vault Architecture & Map of Content (MOC) Designer | Designs simple, maintainable folder + tag + MOC architectures for Obsidian, Notion, or Markdown vaults without over-engineering. |
| [`faber-book-notes`](./skills/faber-book-notes/SKILL.md) | Non-Fiction Book & Paper Synthesis Builder | Turns chapter highlights and reading notes into progressive summaries, core arguments, counter-arguments, and actionable takeaways. |
| [`faber-podcast-notes`](./skills/faber-podcast-notes/SKILL.md) | Podcast, Lecture & Video Transcript Synthesizer | Extracts timestamped takeaways, frameworks, tools mentioned, and follow-up questions from long audio/video transcripts. |
| [`faber-decision-log`](./skills/faber-decision-log/SKILL.md) | Structured Decision Log & ADR Writer | Documents high-stakes personal, product, or technical decisions with options, trade-offs, assumptions, and review dates to prevent hindsight bias. |
| [`faber-weekly-review`](./skills/faber-weekly-review/SKILL.md) | 15-Minute Weekly Review & Next-Week Reset | Runs a crisp weekly audit of completed wins, stalled commitments, open loops, and top 3 priorities for next week. |
| [`faber-goal-okr`](./skills/faber-goal-okr/SKILL.md) | Measurable OKR & Quarterly Milestone Planner | Translates ambitious goals into crisp Objectives, quantifiable Key Results (with baselines & targets), and weekly leading indicators. |
| [`faber-read-queue`](./skills/faber-read-queue/SKILL.md) | Anti-Hoarding Reading & Learning Queue Curator | Prunes bloated bookmark/read-it-later lists into a lean active queue ranked by immediate utility, relevance, and time-to-value. |
| [`faber-flashcards`](./skills/faber-flashcards/SKILL.md) | Spaced-Repetition Flashcard Designer (Anki / SuperMemo) | Transforms study notes or documentation into high-retention, atomic Q&A and cloze flashcards following SuperMemo 20 Rules. |
| [`faber-knowledge-gap`](./skills/faber-knowledge-gap/SKILL.md) | Skill & Knowledge-Gap Diagnostic Mapper | Audits what you know vs what you actually need for a target role, project, or exam and builds a minimal, prerequisite-ordered learning map. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-pkm`)
- **Local Installer:** Select `faber-pkm` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
