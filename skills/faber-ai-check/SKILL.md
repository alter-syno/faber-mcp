---
name: faber-ai-check
description: Teaches everyday users how to spot 'hallucinations' (fake quotes, wrong fees, made-up laws, math slips) in 30 seconds. Part of Faber AI Easy (Non-Tech Guides).
---

# 3-Step Habit to Catch When AI Is Confidently Guessing (`faber-ai-check`)

> **Suite:** Faber AI Easy · **Category:** Non-Tech Guides · **Standards:** Plain everyday examples, strict privacy/no-PII guidance, hallucination verification habits, current tool comparison (`[VERIFY]` live tiers).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Teaches everyday users how to spot 'hallucinations' (fake quotes, wrong fees, made-up laws, math slips) in 30 seconds.

- **Target audience:** everyday beginners (parents, students, office workers, seniors, shop owners) learning to use ChatGPT, Gemini, and Claude safely and usefully with zero jargon.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for 3-Step Habit to Catch When AI Is Confidently Guessing:
1. An AI answer you want to double-check (paste it if you have one): ____
2. Topic (health, money/tax, travel/visa, school citation, news): ____
3. Why it matters (high-stakes vs casual): ____
4. Whether your AI app has web search turned on: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | An AI answer you want to double-check (paste it if you have one) | Required before finalizing | Ask once if missing |
| 2 | Topic (health, money/tax, travel/visa, school citation, news) | Required before finalizing | Ask once if missing |
| 3 | Why it matters (high-stakes vs casual) | Required before finalizing | Ask once if missing |
| 4 | Whether your AI app has web search turned on | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **High-Stakes Verify Rule** | ALWAYS double-check live **prices, government fees/deadlines, medical/dosage info, legal rules, phone numbers, and academic citations** on the official source | Verify online / official primary source when live |
| **3 Spot-Check Tests** | 1) Ask 'What parts of this might be outdated or need checking on an official site?', 2) Click/verify any URL or book quote directly, 3) Never trust confident tone alone as proof | Verify online / official primary source when live |
| **Math & Dates** | Spot-check exact money totals and weekday-date matches | Verify online / official primary source when live |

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

1. **Avoid:** Copying an AI-invented court case, book citation, or phone number straight into a paper or email.
2. **Avoid:** Trusting an AI's confident tone on live fees, tax deadlines, or medical dosages without checking the official source.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (High-Stakes Verify Rule) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Copying an AI-invented court case, book citation, or phone number straight into a paper or).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### 3-Step Habit to Catch When AI Is Confidently Guessing — Summary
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
- **Related suite router:** Return to `faber-ai-easy` when the user's request shifts to another task inside Faber AI Easy.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-ai-check` — *"Help me with 3-step habit to catch when ai is confidently guessing. Ask me the quick interactive questions first."*
- `/faber-ai-check` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-ai-check` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
