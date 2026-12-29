---
name: faber-decision-log
description: Documents high-stakes personal, product, or technical decisions with options, trade-offs, assumptions, and review dates to prevent hindsight bias. Part of Faber PKM (Productivity).
---

# Structured Decision Log & ADR Writer (`faber-decision-log`)

> **Suite:** Faber PKM · **Category:** Productivity · **Standards:** Zettelkasten atomic notes, PARA / Johnny.Decimal / MOCs (Maps of Content), Architecture Decision Records (ADR), OKR framework, SuperMemo/Anki spaced repetition principles.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Documents high-stakes personal, product, or technical decisions with options, trade-offs, assumptions, and review dates to prevent hindsight bias.

- **Target audience:** students, engineers, writers, and researchers building practical Obsidian, Notion, Logseq, or Markdown knowledge systems.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Structured Decision Log & ADR Writer:
1. Decision to make or record: ____
2. Options considered (2–4 concrete alternatives): ____
3. Key constraints (budget, timeline, reversible vs irreversible): ____
4. Expected outcome & review date (e.g. 30 / 90 days): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Decision to make or record | Required before finalizing | Ask once if missing |
| 2 | Options considered (2–4 concrete alternatives) | Required before finalizing | Ask once if missing |
| 3 | Key constraints (budget, timeline, reversible vs irreversible) | Required before finalizing | Ask once if missing |
| 4 | Expected outcome & review date (e.g. 30 / 90 days) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **ADR / Decision Schema** | Context → Options & Trade-offs Table → Decision → Assumptions → Reversible? → Review Date | Verify online / official docs when version-sensitive |
| **Pre-Mortem** | State 2–3 specific conditions that would prove this decision wrong (`Kill / Pivot Criteria`) | Verify online / official docs when version-sensitive |
| **One-Way vs Two-Way Door** | Flag whether the choice is easily reversible (decide fast) or irreversible (verify carefully) | Verify online / official docs when version-sensitive |
| **Quantify Trade-Offs** | Compare options on concrete axes (cost, time, risk, maintenance) — never vague pros/cons | Verify online / official docs when version-sensitive |
| **Hindsight Guard** | Record confidence % (`60% / 80%`) and key assumptions BEFORE seeing the outcome | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Presenting only the chosen option with zero real alternatives or trade-offs.
2. **Avoid:** Writing 'we chose X because it is better and more scalable' without concrete criteria.
3. **Avoid:** Forgetting to set a review date or reversal trigger.
4. **Avoid:** Treating a reversible 2-way door decision like a permanent commitment.

## 7. Pre-Answer Action Checklist

- [ ] Compare at least 2 realistic alternatives in a structured table.
- [ ] Classify reversibility (1-way vs 2-way door).
- [ ] Record explicit assumptions, confidence %, and kill/pivot criteria.
- [ ] Include a concrete calendar review date.
- [ ] Keep the entire ADR readable on one screen.

## 8. Compact Output Template

```markdown
### Structured Decision Log & ADR Writer — Summary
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
- `/faber-decision-log` — *"Help me with structured decision log & adr writer. Ask me the quick interactive questions first."*
- `/faber-decision-log` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-decision-log` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
