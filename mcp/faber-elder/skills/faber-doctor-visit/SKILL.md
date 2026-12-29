---
name: faber-doctor-visit
description: Compresses symptoms, vitals logs, current meds, and top 3 questions into a 1-page sheet doctors can scan in 60 seconds. Part of Faber Elder (Everyday).
---

# Caregiver Doctor-Visit Prep & Questions Sheet (`faber-doctor-visit`)

> **Suite:** Faber Elder · **Category:** Everyday · **Standards:** Non-prescribing caregiver organization; CDC STEADI fall-prevention principles, large-print readability (≥16pt), immediate medical/emergency escalation boundaries.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Compresses symptoms, vitals logs, current meds, and top 3 questions into a 1-page sheet doctors can scan in 60 seconds.

- **Target audience:** family caregivers, adult children, and helpers supporting aging parents or seniors safely and patiently (non-medical).
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Caregiver Doctor-Visit Prep & Questions Sheet:
1. Appointment purpose (routine follow-up / new symptom / specialist): ____
2. Timeline of symptoms or home readings (BP, blood sugar, weight): ____
3. Current meds/supplements list: ____
4. Top 3 concerns the family needs answered: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Appointment purpose (routine follow-up / new symptom / specialist) | Required before finalizing | Ask once if missing |
| 2 | Timeline of symptoms or home readings (BP, blood sugar, weight) | Required before finalizing | Ask once if missing |
| 3 | Current meds/supplements list | Required before finalizing | Ask once if missing |
| 4 | Top 3 concerns the family needs answered | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **1-Page Clinical Clarity** | Include: **Reason for Visit**, **Dated Symptom/Vitals Log**, **Current Meds**, **Top 3 Questions**, **Space for Doctor's Plan** | Verify online / official primary source when live |
| **Urgent Red Flags** | If acute chest pain, sudden weakness/slurred speech, severe breathlessness, or head-injury fall is present → seek emergency care immediately | Verify online / official primary source when live |
| **Teach-Back Note** | Write down exact next steps, warning signs to watch, and follow-up date before leaving | Verify online / official primary source when live |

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

1. **Avoid:** Relying on memory during a 10-minute consult and forgetting the main symptom.
2. **Avoid:** Forgetting to list over-the-counter supplements or herbal teas.
3. **Avoid:** Leaving without written clarity on whether a new med replaces or adds to an old one.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (1-Page Clinical Clarity) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Relying on memory during a 10-minute consult and forgetting the main symptom).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Caregiver Doctor-Visit Prep & Questions Sheet — Summary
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
- **Related suite router:** Return to `faber-elder` when the user's request shifts to another task inside Faber Elder.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-doctor-visit` — *"Help me with caregiver doctor-visit prep & questions sheet. Ask me the quick interactive questions first."*
- `/faber-doctor-visit` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-doctor-visit` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
