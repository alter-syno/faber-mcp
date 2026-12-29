---
name: faber-msg-tone
description: Checks if a draft message sounds harsh, passive-aggressive, needy, or confusing and offers 2–3 natural rewrites. Part of Faber Social (Everyday).
---

# Text & Email Tone Checker Before You Hit Send (`faber-msg-tone`)

> **Suite:** Faber Social · **Category:** Everyday · **Standards:** Human non-cliché tone, zero robotic corporate phrasing, cultural/language respect (English/Filipino/Taglish adaptable), short-message clarity.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Checks if a draft message sounds harsh, passive-aggressive, needy, or confusing and offers 2–3 natural rewrites.

- **Target audience:** anyone writing tricky everyday texts, replies, invitations, sympathies, declines, or coordinating family and friends with warmth and clarity.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Text & Email Tone Checker Before You Hit Send:
1. Exact draft message you plan to send: ____
2. Recipient (friend / partner / boss / parent / client / group chat): ____
3. What outcome you actually want: ____
4. Tone target (warm / calm & firm / casual / polite): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Exact draft message you plan to send | Required before finalizing | Ask once if missing |
| 2 | Recipient (friend / partner / boss / parent / client / group chat) | Required before finalizing | Ask once if missing |
| 3 | What outcome you actually want | Required before finalizing | Ask once if missing |
| 4 | Tone target (warm / calm & firm / casual / polite) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Friction Audit** | Spot accidental triggers: all-caps, curt 'K.', vague guilt-tripping, or buried requests | Verify online / official primary source when live |
| **Preserve Voice** | Keep the user's natural phrasing and length — never rewrite a 2-line text into a formal essay | Verify online / official primary source when live |
| **2–3 Options** | Provide Soft, Balanced (recommended), and Direct versions so the user picks their exact fit | Verify online / official primary source when live |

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

1. **Avoid:** Turning a casual friend text into stiff HR-speak ('Thank you for your understanding!').
2. **Avoid:** Softening a necessary boundary so much that the request disappears.
3. **Avoid:** Adding emojis or exclamation marks that clash with a serious topic.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Friction Audit) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Turning a casual friend text into stiff HR-speak ('Thank you for your understanding!')).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Text & Email Tone Checker Before You Hit Send — Summary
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
- **Related suite router:** Return to `faber-social` when the user's request shifts to another task inside Faber Social.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-msg-tone` — *"Help me with text & email tone checker before you hit send. Ask me the quick interactive questions first."*
- `/faber-msg-tone` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-msg-tone` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
