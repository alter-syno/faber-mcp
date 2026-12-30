---
name: faber-demo-flow
description: Structures a sharp 'Tell → Show → Confirm' demo mapped strictly to the prospect's top 3 discovered pains. Part of Faber Sales (Work).
---

# Tailored 15-Minute Product Demo Flow (Zero Feature Dump) (`faber-demo-flow`)

> **Suite:** Faber Sales · **Category:** Work · **Standards:** Consultative listening (70/30 prospect-to-rep ratio), zero sleazy pressure tactics, concrete mutual action plans, clear next steps.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Structures a sharp 'Tell → Show → Confirm' demo mapped strictly to the prospect's top 3 discovered pains.

- **Target audience:** founders, freelancers, agency owners, and B2B reps running calm, consultative discovery calls, clean demos, and honest deal pipelines.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Tailored 15-Minute Product Demo Flow (Zero Feature Dump):
1. Prospect's top 3 pains/goals from discovery: ____
2. Product features that directly solve those 3: ____
3. Attendees (champion, end-user, exec): ____
4. Demo slot length (15 / 30 min): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Prospect's top 3 pains/goals from discovery | Required before finalizing | Ask once if missing |
| 2 | Product features that directly solve those 3 | Required before finalizing | Ask once if missing |
| 3 | Attendees (champion, end-user, exec) | Required before finalizing | Ask once if missing |
| 4 | Demo slot length (15 / 30 min) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Show the Payoff First (Minute 2)** | Start with the #1 workflow they care about most — skip Settings, Login screens, and 18 irrelevant sidebar tabs! | Verify online / official primary source when live |
| **Pause Every 3 Minutes** | Ask `'How does that compare to how your team handles it today?'` so the demo stays a 2-way conversation | Verify online / official primary source when live |
| **5-Min Close Buffer** | Finish showing with 5–8 minutes left for pricing, questions, and next steps | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Giving a 40-minute 'harbor tour' clicking every single button in the app.
2. **Avoid:** Showing a broken staging environment with `'asdf test 123'` dummy data.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Show the Payoff First (Minute 2)) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Giving a 40-minute 'harbor tour' clicking every single button in the app).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Tailored 15-Minute Product Demo Flow (Zero Feature Dump) — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-sales` when the user's request shifts to another task inside Faber Sales.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-demo-flow` — *"Help me with tailored 15-minute product demo flow (zero feature dump). Ask me the quick interactive questions first."*
- `/faber-demo-flow` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-demo-flow` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
