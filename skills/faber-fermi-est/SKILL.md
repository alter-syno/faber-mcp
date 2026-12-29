---
name: faber-fermi-est
description: Breaks seemingly impossible numerical questions into transparent, order-of-magnitude assumptions with clean low/mid/high bounds. Part of Faber Think (Critical Thinking).
---

# Back-of-the-Envelope Fermi Estimation Workshop (`faber-fermi-est`)

> **Suite:** Faber Think · **Category:** Critical Thinking · **Standards:** Fermi order-of-magnitude decomposition, Bayes' Theorem (`P(H|E)`), Expected Value (`EV = Σ p_i v_i`), Theory of Constraints, Kahneman outside-view base rates.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Breaks seemingly impossible numerical questions into transparent, order-of-magnitude assumptions with clean low/mid/high bounds.

- **Target audience:** founders, engineers, students, strategists, and curious thinkers using structured mental models, Fermi estimation, Bayes, and risk math.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Back-of-the-Envelope Fermi Estimation Workshop:
1. Question to estimate (market size, workload, cost, capacity, physics): ____
2. Known anchor facts you already have: ____
3. Required precision (order of magnitude vs ±30%): ____
4. Units/currency: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Question to estimate (market size, workload, cost, capacity, physics) | Required before finalizing | Ask once if missing |
| 2 | Known anchor facts you already have | Required before finalizing | Ask once if missing |
| 3 | Required precision (order of magnitude vs ±30%) | Required before finalizing | Ask once if missing |
| 4 | Units/currency | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Explicit Decomposition** | Break into 3–6 independent multiplicative factors (`A × B × C`), showing units on every term so errors cancel | Verify online / official primary source when live |
| **Low / Mid / High Range** | Give an honest confidence interval instead of false precision (`~12,000–25,000`, never `18,412.37`) | Verify online / official primary source when live |
| **Sensitivity Check** | Identify which 1–2 assumptions dominate the final answer so you know what to verify first | Verify online / official primary source when live |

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

1. **Avoid:** Giving a single fake-precise number with 4 decimal places from rough guesses.
2. **Avoid:** Hiding assumptions inside prose instead of a transparent calculation table.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Explicit Decomposition) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Giving a single fake-precise number with 4 decimal places from rough guesses).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Back-of-the-Envelope Fermi Estimation Workshop — Summary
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
- **Related suite router:** Return to `faber-think` when the user's request shifts to another task inside Faber Think.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-fermi-est` — *"Help me with back-of-the-envelope fermi estimation workshop. Ask me the quick interactive questions first."*
- `/faber-fermi-est` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-fermi-est` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
