---
name: faber-help-ask
description: Shows non-techy users the exact 4 facts and clean screenshot to send family or support so problems get solved on the first reply. Part of Faber Online Life (Non-Tech Guides).
---

# How to Ask for Tech Help So It Gets Fixed in 1 Minute (`faber-help-ask`)

> **Suite:** Faber Online Life · **Category:** Non-Tech Guides · **Standards:** Zero raw OTP/PIN/card sharing, official portal verification (`[VERIFY]`), calm step-by-step troubleshooting.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Shows non-techy users the exact 4 facts and clean screenshot to send family or support so problems get solved on the first reply.

- **Target audience:** everyday non-techy people navigating e-wallets, online payments, account lockouts, Smart TVs, government portals, social privacy, and parcel deliveries calmly.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for How to Ask for Tech Help So It Gets Fixed in 1 Minute:
1. What is broken right now (phone, laptop, app, printer, Wi-Fi): ____
2. Who you're asking (techy family member / IT helpdesk / vendor support): ____
3. Exact error message (if any): ____
4. What you already tried: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | What is broken right now (phone, laptop, app, printer, Wi-Fi) | Required before finalizing | Ask once if missing |
| 2 | Who you're asking (techy family member / IT helpdesk / vendor support) | Required before finalizing | Ask once if missing |
| 3 | Exact error message (if any) | Required before finalizing | Ask once if missing |
| 4 | What you already tried | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **The 4-Line Magic Help Message** | 1) **Device & App** ('Windows 11 laptop, Chrome'), 2) **What I tried to do** ('Upload PDF to SSS portal'), 3) **Exact error message** (attach clear cropped screenshot — NO passwords/IDs!), 4) **What I already tried** ('Restarted laptop & tried Edge') | Verify online / official primary source when live |
| **Crop Out Private Info** | Never include passwords, OTPs, or full bank numbers in a support screenshot | Verify online / official primary source when live |
| **Exact Error > 'It's Broken'** | Copying the exact error code/wording cuts back-and-forth from 20 messages down to 1 | Verify online / official primary source when live |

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

1. **Avoid:** Texting 'My computer isn't working, help!' with zero device name, app name, or error screenshot.
2. **Avoid:** Sending a full-screen uncropped screenshot that accidentally exposes private chats, IDs, or bank balances.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (The 4-Line Magic Help Message) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Texting 'My computer isn't working, help!' with zero device name, app name, or error scree).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### How to Ask for Tech Help So It Gets Fixed in 1 Minute — Summary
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
- **Related suite router:** Return to `faber-online-life` when the user's request shifts to another task inside Faber Online Life.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-help-ask` — *"Help me with how to ask for tech help so it gets fixed in 1 minute. Ask me the quick interactive questions first."*
- `/faber-help-ask` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-help-ask` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
