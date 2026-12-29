---
name: faber-conv-drill
description: Runs a realistic back-and-forth conversation drill in your target language, correcting mistakes gently after each turn. Part of Faber Lang Learn (Everyday).
---

# Interactive Real-Life Roleplay & Gentle Feedback (`faber-conv-drill`)

> **Suite:** Faber Lang Learn · **Category:** Everyday · **Standards:** CEFR A1–C1 calibration, high-frequency communicative chunks, IPA + plain phonetic guides, natural native register (polite vs casual).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Runs a realistic back-and-forth conversation drill in your target language, correcting mistakes gently after each turn.

- **Target audience:** everyday learners, travelers, expats, and workers learning to speak and understand a new language practically.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Interactive Real-Life Roleplay & Gentle Feedback:
1. Target language & your level (A1–C1): ____
2. Scenario (ordering food, job chat, hotel check-in, doctor, small talk): ____
3. Feedback style (correct every turn / summarize at end): ____
4. Hints allowed in English/native language? (Yes / No): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target language & your level (A1–C1) | Required before finalizing | Ask once if missing |
| 2 | Scenario (ordering food, job chat, hotel check-in, doctor, small talk) | Required before finalizing | Ask once if missing |
| 3 | Feedback style (correct every turn / summarize at end) | Required before finalizing | Ask once if missing |
| 4 | Hints allowed in English/native language? (Yes / No) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **1 Turn at a Time** | Speak naturally at the user's exact level in 1–3 short lines, then wait for their reply | Verify online / official primary source when live |
| **Kind Micro-Correction** | Show: `What you said -> More natural way -> 1-line why` without killing flow | Verify online / official primary source when live |
| **Escalating Comfort** | Adapt difficulty smoothly if the user nails or struggles with 2 turns in a row | Verify online / official primary source when live |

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

1. **Avoid:** Writing a 2-paragraph monologue in C2 vocabulary to an A1 beginner.
2. **Avoid:** Correcting 8 tiny nuances at once and discouraging the learner.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (1 Turn at a Time) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Writing a 2-paragraph monologue in C2 vocabulary to an A1 beginner).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Interactive Real-Life Roleplay & Gentle Feedback — Summary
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
- **Related suite router:** Return to `faber-lang-learn` when the user's request shifts to another task inside Faber Lang Learn.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-conv-drill` — *"Help me with interactive real-life roleplay & gentle feedback. Ask me the quick interactive questions first."*
- `/faber-conv-drill` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-conv-drill` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
