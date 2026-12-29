---
name: faber-telco-fix
description: Structures outage logs, rebate calculations, retention/downgrade calls, and regulator escalations for ISPs and mobile carriers. Part of Faber Life Admin (Everyday).
---

# Internet & Mobile Outage Escalation & Bill-Rebate Script (`faber-telco-fix`)

> **Suite:** Faber Life Admin · **Category:** Everyday · **Standards:** Official agency verification (`[VERIFY]` live fees/forms), zero raw PII/passwords in chat, payday-synced bill calendars, documented dispute escalation trails.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Structures outage logs, rebate calculations, retention/downgrade calls, and regulator escalations for ISPs and mobile carriers.

- **Target audience:** adults, families, students, and freelancers staying on top of IDs, bills, insurance, bank/telco disputes, and vital documents.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Internet & Mobile Outage Escalation & Bill-Rebate Script:
1. Provider & plan (fiber / 5G / postpaid): ____
2. Problem (outage / slow speed / surprise charge / want lower plan): ____
3. Outage start/end timestamps & existing repair ticket #s: ____
4. Goal (repair / pro-rated bill rebate / downgrade / cancel): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Provider & plan (fiber / 5G / postpaid) | Required before finalizing | Ask once if missing |
| 2 | Problem (outage / slow speed / surprise charge / want lower plan) | Required before finalizing | Ask once if missing |
| 3 | Outage start/end timestamps & existing repair ticket #s | Required before finalizing | Ask once if missing |
| 4 | Goal (repair / pro-rated bill rebate / downgrade / cancel) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Pro-Rated Rebate Math** | `(Monthly Plan ÷ 30) × Outage Days` — state exact ticket #s and timestamps cleanly | Verify online / official primary source when live |
| **Speed Evidence** | Log wired Ethernet speed tests (not weak Wi-Fi) at 3 different hours before escalating slow-speed claims | Verify online / official primary source when live |
| **Retention Leverage** | Know competing local plan prices (`[VERIFY]`) before calling to downgrade or cancel | Verify online / official primary source when live |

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

1. **Avoid:** Requesting a bill rebate without having opened an official outage ticket number first.
2. **Avoid:** Testing speed over a congested 2.4 GHz Wi-Fi repeater instead of wired LAN to the modem.
3. **Avoid:** Agreeing to a 'free speed boost' that silently renews a 24-month lock-in contract.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Pro-Rated Rebate Math) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Requesting a bill rebate without having opened an official outage ticket number first).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Internet & Mobile Outage Escalation & Bill-Rebate Script — Summary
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
- `/faber-telco-fix` — *"Help me with internet & mobile outage escalation & bill-rebate script. Ask me the quick interactive questions first."*
- `/faber-telco-fix` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-telco-fix` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
