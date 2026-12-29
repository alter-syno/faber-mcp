---
name: faber-drink-calc
description: Calculates realistic non-alcoholic and alcoholic drink + ice totals by guest count, weather, and party hours. Part of Faber Host (Everyday).
---

# Exact Party Ice, Water, Coffee & Drink Calculator (`faber-drink-calc`)

> **Suite:** Faber Host · **Category:** Everyday · **Standards:** USDA food-holding temp safety (hot ≥60°C / cold ≤4°C, 2-hr rule), realistic portion & ice math, cross-contact allergy safety.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Calculates realistic non-alcoholic and alcoholic drink + ice totals by guest count, weather, and party hours.

- **Target audience:** home hosts entertaining friends, family dinners, housewarmings, or overnight guests without kitchen stress.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Exact Party Ice, Water, Coffee & Drink Calculator:
1. Guest count (adults, kids, non-drinkers): ____
2. Party length (hours) & weather (hot outdoor vs indoor AC): ____
3. Drink menu (water, iced tea/soda, coffee, beer/wine/cocktails): ____
4. Cooler/freezer space: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Guest count (adults, kids, non-drinkers) | Required before finalizing | Ask once if missing |
| 2 | Party length (hours) & weather (hot outdoor vs indoor AC) | Required before finalizing | Ask once if missing |
| 3 | Drink menu (water, iced tea/soda, coffee, beer/wine/cocktails) | Required before finalizing | Ask once if missing |
| 4 | Cooler/freezer space | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Ice Rule (Always Underestimated!)** | Plan **0.5–0.7 kg (1–1.5 lb) of ice per guest** for indoor parties, **1 kg (2 lb)** for hot outdoor/cocktails — keep drinking ice separate from bottle-chilling ice | Verify online / official primary source when live |
| **Drink Pacing** | Baseline ~2 drinks/person in Hour 1, ~1 drink/person each hour after; ALWAYS stock 40–50% appealing zero-proof options + cold water | Verify online / official primary source when live |
| **Glass Markers** | Provide simple markers/sharpie on cups so guests don't grab 4 new glasses each | Verify online / official primary source when live |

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

1. **Avoid:** Running out of ice 45 minutes into a summer party.
2. **Avoid:** Forgetting appealing cold non-alcoholic options for drivers and non-drinkers.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Ice Rule (Always Underestimated!)) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Running out of ice 45 minutes into a summer party).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Exact Party Ice, Water, Coffee & Drink Calculator — Summary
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
- **Related suite router:** Return to `faber-host` when the user's request shifts to another task inside Faber Host.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-drink-calc` — *"Help me with exact party ice, water, coffee & drink calculator. Ask me the quick interactive questions first."*
- `/faber-drink-calc` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-drink-calc` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
