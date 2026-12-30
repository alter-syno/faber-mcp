---
name: faber-user-intv
description: Writes 8–10 past-behavior interview questions that uncover real workflows and pain instead of polite fake compliments. Part of Faber UX Res (Product & Data).
---

# Non-Leading User Discovery Interview Guide (Mom-Test Style) (`faber-user-intv`)

> **Suite:** Faber UX Res · **Category:** Product & Data · **Standards:** Non-leading Mom-Test interviewing, Nielsen's 10 Usability Heuristics, 5-user usability testing economics, evidence-grounded synthesis.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Writes 8–10 past-behavior interview questions that uncover real workflows and pain instead of polite fake compliments.

- **Target audience:** UX researchers, product designers, and founders running unbiased user interviews, usability tests, card sorts, and heuristic evaluations.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Non-Leading User Discovery Interview Guide (Mom-Test Style):
1. Product/problem space & research question: ____
2. Target participant role: ____
3. Interview length (20 / 30 / 45 min): ____
4. Current assumptions you want to test: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Product/problem space & research question | Required before finalizing | Ask once if missing |
| 2 | Target participant role | Required before finalizing | Ask once if missing |
| 3 | Interview length (20 / 30 / 45 min) | Required before finalizing | Ask once if missing |
| 4 | Current assumptions you want to test | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Ask About Past Behavior, NEVER Hypothetical Futures!** | Replace `'Would you pay $15/mo for this?'` (people lie politely!) with `'Walk me through the LAST time you tried to solve X — what tools did you open, and where did you get stuck?'` | Verify online / official primary source when live |
| **Embrace 5-Second Silences** | After a participant answers, pause quietly — the most honest insight almost always comes in their second sentence | Verify online / official primary source when live |
| **Warm-Up → Story → Probe → Wrap** | Keep to 6–8 core prompts so you can follow real threads deeply | Verify online / official primary source when live |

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

1. **Avoid:** Pitching your prototype for 15 minutes and then asking 'So, do you love it?'
2. **Avoid:** Asking double-barreled or leading questions ('Don't you hate how slow X is?').

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Ask About Past Behavior, NEVER Hypothetical Futures!) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Pitching your prototype for 15 minutes and then asking 'So, do you love it?').
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Non-Leading User Discovery Interview Guide (Mom-Test Style) — Summary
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
- **Related suite router:** Return to `faber-ux-res` when the user's request shifts to another task inside Faber UX Res.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-user-intv` — *"Help me with non-leading user discovery interview guide (mom-test style). Ask me the quick interactive questions first."*
- `/faber-user-intv` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-user-intv` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
