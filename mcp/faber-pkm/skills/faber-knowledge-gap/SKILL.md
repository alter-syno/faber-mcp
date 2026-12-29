---
name: faber-knowledge-gap
description: Audits what you know vs what you actually need for a target role, project, or exam and builds a minimal, prerequisite-ordered learning map. Part of Faber PKM (Productivity).
---

# Skill & Knowledge-Gap Diagnostic Mapper (`faber-knowledge-gap`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Audits what you know vs what you actually need for a target role, project, or exam and builds a minimal, prerequisite-ordered learning map.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Skill & Knowledge-Gap Diagnostic Mapper:
1. Target goal (job role / project build / certification / exam): ____
2. What you already know comfortably: ____
3. Timeline & weekly study hours: ____
4. Preferred learning style (build projects / docs / practice drills): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target goal (job role / project build / certification / exam) | Required before finalizing | Ask once if missing |
| 2 | What you already know comfortably | Required before finalizing | Ask once if missing |
| 3 | Timeline & weekly study hours | Required before finalizing | Ask once if missing |
| 4 | Preferred learning style (build projects / docs / practice drills) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Prerequisite Order** | Order gaps strictly by dependency (foundations → core mechanics → applied integration) | Verify online / official docs when version-sensitive |
| **80/20 Core Filter** | Separate **Must-Know (blocks shipping/passing)** from **Nice-to-Know (defer)** | Verify online / official docs when version-sensitive |
| **Verification Test** | Attach a concrete proof-of-mastery task (build X, solve Y without notes) to every gap | Verify online / official docs when version-sensitive |
| **Time Reality** | Match total estimated hours to the user's real weekly budget (flag scope cuts if timeline is too tight) | Verify online / official docs when version-sensitive |
| **Primary Sources** | Point to official docs, specs, or hands-on drills — never vague 'watch tutorials' | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Generating a massive 18-month roadmap when the user has 4 weeks.
2. **Avoid:** Recommending passive video-watching without active recall or build milestones.
3. **Avoid:** Skipping prerequisites and jumping straight to advanced frameworks.
4. **Avoid:** Padding the list with buzzwords irrelevant to the user's actual target.

## 7. Pre-Answer Action Checklist

- [ ] Acknowledge existing strengths so the user doesn't re-study known basics.
- [ ] Classify gaps into Critical / Important / Defer.
- [ ] Verify realistic hours against the stated deadline.
- [ ] Attach a concrete 'prove you know it' milestone to every gap.
- [ ] Deliver as a compact ordered table.

## 8. Compact Output Template

```markdown
### Skill & Knowledge-Gap Diagnostic Mapper — Summary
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
- `/faber-knowledge-gap` — *"Help me with skill & knowledge-gap diagnostic mapper. Ask me the quick interactive questions first."*
- `/faber-knowledge-gap` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-knowledge-gap` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
