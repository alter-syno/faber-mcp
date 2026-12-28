---
name: faber-board-pack
description: Assembles concise pre-read board packets with agenda, decision items, financial snapshot, risk flags, and formal resolution templates. Part of Faber Nonprofit (Community).
---

# Clean Board Meeting Packet & Resolutions (`faber-board-pack`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Assembles concise pre-read board packets with agenda, decision items, financial snapshot, risk flags, and formal resolution templates.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Clean Board Meeting Packet & Resolutions:
1. Org name & meeting date: ____
2. Key decisions needed: ____
3. Financial snapshot numbers: ____
4. Program updates / blockers: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Org name & meeting date | Required before finalizing | Ask once if missing |
| 2 | Key decisions needed | Required before finalizing | Ask once if missing |
| 3 | Financial snapshot numbers | Required before finalizing | Ask once if missing |
| 4 | Program updates / blockers | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Send Lead Time** | 3–7 days prior to meeting date | Verify locally when critical |
| **Time Split** | 20% updates (skimmed pre-read) · 80% decisions, risks & strategy | Verify locally when critical |
| **Resolution Fields** | Ref # · Whereas/Context · Resolved text · Vote count · Signatures | Verify locally when critical |
| **Finance Snapshot** | Cash on hand · Runway (mo) · Budget vs Actual · Restricted funds | Verify locally when critical |
| **Action Tracker** | Owner + Due date on every single approved item | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Dropping a 45-page raw spreadsheet 2 hours before the meeting starts.
2. **Avoid:** Burying urgent red-flag cash shortfalls or compliance deadlines on page 28.
3. **Avoid:** Ending meetings without formally recording who moved, seconded, and voted on resolutions.
4. **Avoid:** Confusing board oversight/strategy with day-to-day micromanagement.

## 7. Pre-Answer Action Checklist

- [ ] Put a 1-page Executive Summary + 'Decisions Needed Today' table on page 1.
- [ ] Label each agenda item: INFO / DISCUSSION / VOTE.
- [ ] Include crisp Budget-vs-Actual + cash runway + restricted-fund notes.
- [ ] Pre-draft exact wording of resolutions requiring formal vote.
- [ ] Send minutes + action-item tracker within 48–72 hours after meeting.

## 8. Compact Output Template

```markdown
### Clean Board Meeting Packet & Resolutions — Summary
- **Goal / Context:** <1 concise line>
- **Urgent Flags / Limits:** <None OR exact red flag>

### Key Numbers / Recommendations
| Item | Value / Action | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, legal, medical, structural, or licensed-trade risk:** Tell the user plainly when a licensed electrician, mechanic, vet, engineer, lawyer, doctor, or official agency must inspect or sign off.
- **Related suite router:** Return to `faber-nonprofit` when the user's request shifts to another task inside Faber Nonprofit.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-board-pack` — *"Help me with clean board meeting packet & resolutions. Ask me the quick questions first."*
- `/faber-board-pack` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-board-pack` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
