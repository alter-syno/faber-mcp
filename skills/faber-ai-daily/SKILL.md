---
name: faber-ai-daily
description: Matches 10 real, immediately useful daily tasks (bill explaining, meal plans, polite messages, trip ideas) to your actual lifestyle. Part of Faber AI Easy (Non-Tech Guides).
---

# 10 Practical Everyday Uses of AI (With Copy-Paste Examples) (`faber-ai-daily`)

> **Suite:** Faber AI Easy · **Category:** Non-Tech Guides · **Standards:** Plain everyday examples, strict privacy/no-PII guidance, hallucination verification habits, current tool comparison (`[VERIFY]` live tiers).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Matches 10 real, immediately useful daily tasks (bill explaining, meal plans, polite messages, trip ideas) to your actual lifestyle.

- **Target audience:** everyday beginners (parents, students, office workers, seniors, shop owners) learning to use ChatGPT, Gemini, and Claude safely and usefully with zero jargon.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for 10 Practical Everyday Uses of AI (With Copy-Paste Examples):
1. Your daily role (parent / student / office worker / shop owner / retiree): ____
2. 2–3 daily chores that drain your time: ____
3. Language preference (English / Filipino / Taglish): ____
4. Phone or computer?: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Your daily role (parent / student / office worker / shop owner / retiree) | Required before finalizing | Ask once if missing |
| 2 | 2–3 daily chores that drain your time | Required before finalizing | Ask once if missing |
| 3 | Language preference (English / Filipino / Taglish) | Required before finalizing | Ask once if missing |
| 4 | Phone or computer? | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Real Daily Wins** | Explain confusing utility/medical bills in plain words · Turn fridge leftovers into a 20-min dinner · Draft polite tricky texts · Compare 2 appliances honestly · Plan a weekend budget · Summarize long PDFs · Practice a second language | Verify online / official primary source when live |
| **Copy-Paste Ready** | Give 5–10 ultra-short, personalized starter prompts tailored to the user's exact life — zero fluff | Verify online / official primary source when live |
| **Start With 1 Habit** | Pick ONE weekly chore to delegate first so AI becomes genuinely useful instead of overwhelming | Verify online / official primary source when live |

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

1. **Avoid:** Showing developer coding demos to a mom or small-shop owner.
2. **Avoid:** Trying to memorize 50 complicated prompt frameworks instead of using 3 practical daily tasks.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Real Daily Wins) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Showing developer coding demos to a mom or small-shop owner).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### 10 Practical Everyday Uses of AI (With Copy-Paste Examples) — Summary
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
- `/faber-ai-daily` — *"Help me with 10 practical everyday uses of ai (with copy-paste examples). Ask me the quick interactive questions first."*
- `/faber-ai-daily` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-ai-daily` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
