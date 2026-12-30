---
name: faber-opening-rep
description: Builds a clean, cohesive repertoire (1 White setup + 2 Black replies vs `1.e4` & `1.d4`) anchored to plans and pawn structures rather than 20-move memorization. Part of Faber Chess (Everyday).
---

# Practical, Low-Memory Opening Repertoire Builder (`faber-opening-rep`)

> **Suite:** Faber Chess · **Category:** Everyday · **Standards:** Honest calculation without engine-memorization crutches, concrete tactical/endgame fundamentals, realistic study ratios.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Builds a clean, cohesive repertoire (1 White setup + 2 Black replies vs `1.e4` & `1.d4`) anchored to plans and pawn structures rather than 20-move memorization.

- **Target audience:** improving chess players (400–2000 Elo) reviewing games, fixing blunders, studying endgames, and breaking rating plateaus.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Practical, Low-Memory Opening Repertoire Builder:
1. Current rating & preferred style (solid positional / tactical open / simple system): ____
2. Openings you already enjoy playing: ____
3. Time available for opening study (keep ≤15% of study under 1600!): ____
4. Problematic opponent openings: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Current rating & preferred style (solid positional / tactical open / simple system) | Required before finalizing | Ask once if missing |
| 2 | Openings you already enjoy playing | Required before finalizing | Ask once if missing |
| 3 | Time available for opening study (keep ≤15% of study under 1600!) | Required before finalizing | Ask once if missing |
| 4 | Problematic opponent openings | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Plans > 18 Moves of Theory** | Under 1800, learn **opening principles + typical pawn breaks + ideal piece squares + top 5 traps** (moves 1–7 max) | Verify online / official primary source when live |
| **Cohesive Structure** | Pick Black defenses that share similar pawn structures or clear plans against `1.e4`, `1.d4`, and `1.c4/Nf3` | Verify online / official primary source when live |
| **Update Only From Your Real Games** | After each game, look up ONLY the exact move where you left book so your repertoire grows organically | Verify online / official primary source when live |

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

1. **Avoid:** Buying 6 giant 1,200-variation Grandmaster courses at 1000 Elo.
2. **Avoid:** Switching openings every single week after one loss.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Plans > 18 Moves of Theory) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Buying 6 giant 1,200-variation Grandmaster courses at 1000 Elo).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Practical, Low-Memory Opening Repertoire Builder — Summary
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
- **Related suite router:** Return to `faber-chess` when the user's request shifts to another task inside Faber Chess.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-opening-rep` — *"Help me with practical, low-memory opening repertoire builder. Ask me the quick interactive questions first."*
- `/faber-opening-rep` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-opening-rep` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
