---
name: faber-breach-resp
description: Gives a calm, exact, priority-ordered containment checklist the moment an account, email, phone, or card is compromised. Part of Faber Cyber (Security & Ops).
---

# First-60-Minutes Account or Card Compromise Runbook (`faber-breach-resp`)

> **Suite:** Faber Cyber · **Category:** Security & Ops · **Standards:** NIST SP 800-63B password/MFA guidance, FIDO2/WebAuthn passkeys, OWASP personal security hygiene, zero raw secret handling, defensive-only posture.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Gives a calm, exact, priority-ordered containment checklist the moment an account, email, phone, or card is compromised.

- **Target audience:** everyday people, families, freelancers, and small teams protecting their accounts, phones, Wi-Fi, and money from scams and breaches.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for First-60-Minutes Account or Card Compromise Runbook:
1. What was compromised (email / bank-card / social / laptop / malware download): ____
2. How it happened (phishing link, reused password, stolen device, suspicious charge): ____
3. Do you still have access to the account right now?: ____
4. Other accounts sharing that same password: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | What was compromised (email / bank-card / social / laptop / malware download) | Required before finalizing | Ask once if missing |
| 2 | How it happened (phishing link, reused password, stolen device, suspicious charge) | Required before finalizing | Ask once if missing |
| 3 | Do you still have access to the account right now? | Required before finalizing | Ask once if missing |
| 4 | Other accounts sharing that same password | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Exact Containment Order** | 1) Freeze cards / disconnect infected device from Wi-Fi, 2) Reset **primary email** password from a clean device, 3) Revoke all active sessions/OAuth tokens & check forwarding rules, 4) Rotate reused passwords + enable MFA, 5) Notify bank/platform | Verify online / official primary source when live |
| **Check Hidden Persistence** | Inspect email **forwarding rules**, recovery phone/email, and linked third-party apps — attackers hide backdoors there | Verify online / official primary source when live |
| **Document Everything** | Save screenshots, timestamps, and ticket numbers for bank/police reports | Verify online / official primary source when live |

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

1. **Avoid:** Changing the password on an infected PC while malware/keylogger is still running.
2. **Avoid:** Forgetting to check hidden email forwarding rules or revoke existing sessions.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Exact Containment Order) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Changing the password on an infected PC while malware/keylogger is still running).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### First-60-Minutes Account or Card Compromise Runbook — Summary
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
- **Related suite router:** Return to `faber-cyber` when the user's request shifts to another task inside Faber Cyber.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-breach-resp` — *"Help me with first-60-minutes account or card compromise runbook. Ask me the quick interactive questions first."*
- `/faber-breach-resp` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-breach-resp` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
