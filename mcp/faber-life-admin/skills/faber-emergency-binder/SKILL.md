---
name: faber-emergency-binder
description: Builds a clean, non-secret family emergency reference (contacts, banks/policies list, utilities, medical notes) so loved ones aren't stranded. Part of Faber Life Admin (Everyday).
---

# In-Case-of-Emergency (ICE) Family Info Binder (`faber-emergency-binder`)

> **Suite:** Faber Life Admin · **Category:** Everyday · **Standards:** Official agency verification (`[VERIFY]` live fees/forms), zero raw PII/passwords in chat, payday-synced bill calendars, documented dispute escalation trails.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Builds a clean, non-secret family emergency reference (contacts, banks/policies list, utilities, medical notes) so loved ones aren't stranded.

- **Target audience:** adults, families, students, and freelancers staying on top of IDs, bills, insurance, bank/telco disputes, and vital documents.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for In-Case-of-Emergency (ICE) Family Info Binder:
1. Household members & dependents: ____
2. Categories to include (contacts, medical, accounts index, home shutoffs, pets): ____
3. Format (printable binder / encrypted digital doc): ____
4. Trusted person(s) who should know where it lives: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Household members & dependents | Required before finalizing | Ask once if missing |
| 2 | Categories to include (contacts, medical, accounts index, home shutoffs, pets) | Required before finalizing | Ask once if missing |
| 3 | Format (printable binder / encrypted digital doc) | Required before finalizing | Ask once if missing |
| 4 | Trusted person(s) who should know where it lives | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Index Not Passwords** | List WHERE accounts/policies live (bank name, policy #, agent phone) — store actual passwords ONLY in a password manager emergency-access setup | Verify online / official primary source when live |
| **Home Shutoffs** | Include exact locations of main water valve, electrical breaker, and gas shutoff | Verify online / official primary source when live |
| **Annual Review** | Update once a year on a fixed date (e.g. New Year or birthday) | Verify online / official primary source when live |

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

1. **Avoid:** Writing raw bank PINs and passwords on an unencrypted sheet of paper.
2. **Avoid:** Leaving family members with zero list of which bank, HMO, or life insurer holds active policies.
3. **Avoid:** Forgetting to include pet care and school pickup contacts.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Index Not Passwords) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Writing raw bank PINs and passwords on an unencrypted sheet of paper).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### In-Case-of-Emergency (ICE) Family Info Binder — Summary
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
- **Related suite router:** Return to `faber-life-admin` when the user's request shifts to another task inside Faber Life Admin.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-emergency-binder` — *"Help me with in-case-of-emergency (ice) family info binder. Ask me the quick interactive questions first."*
- `/faber-emergency-binder` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-emergency-binder` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
