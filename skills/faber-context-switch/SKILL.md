---
name: faber-context-switch
description: Captures a 30-second working-memory snapshot before an interruption and builds a fast re-entry ritual to cut recovery lag. Part of Faber Focus (Productivity).
---

# Context-Switch Checkpoint & Fast Re-Entry Protocol (`faber-context-switch`)

> **Suite:** Faber Focus · **Category:** Productivity · **Standards:** Eisenhower / ICE / MoSCoW prioritization, Cal Newport time-blocking, Pomodoro (25/5 & 50/10), GTD 2-minute rule, Cognitive Load / Context-Switch cost research.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Captures a 30-second working-memory snapshot before an interruption and builds a fast re-entry ritual to cut recovery lag.

- **Target audience:** developers, founders, students, and busy professionals protecting deep work, cutting overwhelm, and finishing high-impact tasks.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Context-Switch Checkpoint & Fast Re-Entry Protocol:
1. Current task you are pausing (code, writing, research, ops): ____
2. Interruption or second project pulling you away: ____
3. Exact state right now (file/line, hypothesis, next step): ____
4. When you expect to return: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Current task you are pausing (code, writing, research, ops) | Required before finalizing | Ask once if missing |
| 2 | Interruption or second project pulling you away | Required before finalizing | Ask once if missing |
| 3 | Exact state right now (file/line, hypothesis, next step) | Required before finalizing | Ask once if missing |
| 4 | When you expect to return | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **30-Second Breadcrumb** | Record 4 fields before switching: **Goal**, **Current State**, **Exact Next Micro-Step**, **Open Question/Link** | Verify online / official docs when version-sensitive |
| **Batch Interruptions** | Group non-urgent pings into scheduled windows instead of reactive switching | Verify online / official docs when version-sensitive |
| **Clean Workspace Separation** | Use separate browser profiles/window groups or git branches/worktrees per context | Verify online / official docs when version-sensitive |
| **Re-Entry Primer** | On return, read ONLY your 4-line breadcrumb and run the next micro-step before checking chat | Verify online / official docs when version-sensitive |
| **Switch Limit** | Cap major project switches to ≤2–3 per day whenever possible | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Switching away mid-thought assuming 'I'll remember this in 20 minutes' (you won't).
2. **Avoid:** Leaving 30 mixed tabs from 3 projects in one browser window.
3. **Avoid:** Checking email/chat right before trying to resume deep work.
4. **Avoid:** Writing a 2-page handoff note to yourself when 4 crisp lines work better.

## 7. Pre-Answer Action Checklist

- [ ] Capture the 4-field breadcrumb cleanly in <6 lines.
- [ ] Record exact file paths, URLs, or hypotheses provided by the user.
- [ ] Include a 2-step fast re-entry trigger.
- [ ] Suggest workspace separation (tabs/branches) if switching frequently.
- [ ] Zero fluff or lecture prose.

## 8. Compact Output Template

```markdown
### Context-Switch Checkpoint & Fast Re-Entry Protocol — Summary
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
- **Related suite router:** Return to `faber-focus` when the user's request shifts to another task inside Faber Focus.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-context-switch` — *"Help me with context-switch checkpoint & fast re-entry protocol. Ask me the quick interactive questions first."*
- `/faber-context-switch` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-context-switch` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
