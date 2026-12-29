---
name: faber-espresso-dial
description: Fixes sour, bitter, watery, or channeling espresso shots by changing ONE variable at a time (dose, yield, grind, time). Part of Faber Craft Bar (Food & Craft).
---

# Espresso Dial-In & Taste Troubleshooting Matrix (`faber-espresso-dial`)

> **Suite:** Faber Craft Bar · **Category:** Food & Craft · **Standards:** SCA brew ratios & water targets, espresso extraction mechanics (dose/yield/time), whetstone bevel geometry (15° Japanese vs 20° Western), cast-iron polymerization.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Fixes sour, bitter, watery, or channeling espresso shots by changing ONE variable at a time (dose, yield, grind, time).

- **Target audience:** home baristas, tea drinkers, home cooks, and craft hobbyists dialing in coffee, tea, mocktails, spices, sharp knives, and cast iron with precision.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Espresso Dial-In & Taste Troubleshooting Matrix:
1. Current recipe (dose g, yield g, shot time sec, bean roast level): ____
2. Taste note (sour/sharp, bitter/astringent, hollow/watery, uneven): ____
3. Machine & grinder model: ____
4. Basket size & prep tools (scale, WDT, tamper): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Current recipe (dose g, yield g, shot time sec, bean roast level) | Required before finalizing | Ask once if missing |
| 2 | Taste note (sour/sharp, bitter/astringent, hollow/watery, uneven) | Required before finalizing | Ask once if missing |
| 3 | Machine & grinder model | Required before finalizing | Ask once if missing |
| 4 | Basket size & prep tools (scale, WDT, tamper) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **1:2 Baseline** | Start at **1:2 ratio** (e.g. `18 g in -> 36 g out` in **25–32 seconds**), then adjust by taste, not clock alone | Verify online / official primary source when live |
| **Sour vs Bitter Fix** | **Sour/under-extracted** → grind finer, increase yield (`1:2.2–2.5`), or raise temp; **Bitter/over-extracted** → grind coarser or shorten yield (`1:1.7–1.9`) | Verify online / official primary source when live |
| **Change ONE Variable** | Lock dose first and adjust grind or yield one step at a time using a 0.1 g scale | Verify online / official primary source when live |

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

1. **Avoid:** Measuring espresso by volume (ml with crema) instead of grams on a scale.
2. **Avoid:** Changing dose, grind, AND yield all at once so you don't know what worked.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (1:2 Baseline) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Measuring espresso by volume (ml with crema) instead of grams on a scale).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Espresso Dial-In & Taste Troubleshooting Matrix — Summary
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
- **Related suite router:** Return to `faber-craft-bar` when the user's request shifts to another task inside Faber Craft Bar.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-espresso-dial` — *"Help me with espresso dial-in & taste troubleshooting matrix. Ask me the quick interactive questions first."*
- `/faber-espresso-dial` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-espresso-dial` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
