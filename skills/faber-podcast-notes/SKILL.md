---
name: faber-podcast-notes
description: Extracts timestamped takeaways, frameworks, tools mentioned, and follow-up questions from long audio/video transcripts. Part of Faber PKM (Productivity).
---

# Podcast, Lecture & Video Transcript Synthesizer (`faber-podcast-notes`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Extracts timestamped takeaways, frameworks, tools mentioned, and follow-up questions from long audio/video transcripts.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Podcast, Lecture & Video Transcript Synthesizer:
1. Transcript, notes, or key timestamps: ____
2. Episode/video title & speaker(s): ____
3. What you want extracted (Frameworks / Tools & links / Quotes / Action items): ____
4. Target length (5-bullet brief / Full structured notes): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Transcript, notes, or key timestamps | Required before finalizing | Ask once if missing |
| 2 | Episode/video title & speaker(s) | Required before finalizing | Ask once if missing |
| 3 | What you want extracted (Frameworks / Tools & links / Quotes / Action items) | Required before finalizing | Ask once if missing |
| 4 | Target length (5-bullet brief / Full structured notes) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Timestamp Anchors** | Preserve `[HH:MM:SS]` anchors from the transcript beside major topics and quotes | Verify online / official docs when version-sensitive |
| **Zero Ad/Banter Bloat** | Strip sponsor reads, intros, small talk, and verbal filler completely | Verify online / official docs when version-sensitive |
| **Entity Index** | Extract a clean table of Books, Tools, Papers, and People actually mentioned in the transcript | Verify online / official docs when version-sensitive |
| **Fact-Check Flag** | Tag bold statistics or claims made by podcast guests with `[VERIFY]` rather than repeating them as proven fact | Verify online / official docs when version-sensitive |
| **Actionable Close** | End with 2–3 concrete takeaways or questions worth verifying | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Treating off-the-cuff podcast guest claims as verified scientific facts.
2. **Avoid:** Keeping sponsor pitches or small talk in the summary.
3. **Avoid:** Losing timestamps so the user can't jump back to the exact clip.
4. **Avoid:** Inventing tools or references not mentioned in the transcript.

## 7. Pre-Answer Action Checklist

- [ ] Strip all filler, banter, and sponsor segments.
- [ ] Preserve real timestamps whenever present in the transcript.
- [ ] Flag unverified guest statistics with `[VERIFY]`.
- [ ] List mentioned resources/tools accurately with zero inventions.
- [ ] Deliver in compact sections + resource table.

## 8. Compact Output Template

```markdown
### Podcast, Lecture & Video Transcript Synthesizer — Summary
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
- `/faber-podcast-notes` — *"Help me with podcast, lecture & video transcript synthesizer. Ask me the quick interactive questions first."*
- `/faber-podcast-notes` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-podcast-notes` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
