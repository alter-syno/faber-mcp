---
name: faber-appstore-prep
description: Prevents common Apple App Review rejections (account deletion, privacy nutrition labels, demo login, IAP rules, metadata) before uploading. Part of Faber Mobile (Programming & Engineering).
---

# Apple App Store Submission & Rejection-Prevention Checklist (`faber-appstore-prep`)

> **Suite:** Faber Mobile · **Category:** Programming & Engineering · **Standards:** 60/120fps frame budget (≤16.6ms / ≤8.3ms), Apple App Store Review Guidelines & Google Play Policy (`[VERIFY]` live requirements), offline-first safety.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Prevents common Apple App Review rejections (account deletion, privacy nutrition labels, demo login, IAP rules, metadata) before uploading.

- **Target audience:** mobile engineers building and shipping smooth, offline-resilient iOS, Android, React Native, and Flutter apps.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Apple App Store Submission & Rejection-Prevention Checklist:
1. App category & monetization (free / subscriptions / IAP / B2B): ____
2. Auth methods (email, Google Sign-In — remember Sign in with Apple rule!): ____
3. Permissions used (camera, location, tracking/ATT): ____
4. First submission or major update?: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | App category & monetization (free / subscriptions / IAP / B2B) | Required before finalizing | Ask once if missing |
| 2 | Auth methods (email, Google Sign-In — remember Sign in with Apple rule!) | Required before finalizing | Ask once if missing |
| 3 | Permissions used (camera, location, tracking/ATT) | Required before finalizing | Ask once if missing |
| 4 | First submission or major update? | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Top 5 Instant Rejection Triggers** | 1) Account creation without **in-app Account Deletion** (Guideline 5.1.1(v)), 2) Social login without **Sign in with Apple** (4.8), 3) Missing working **demo account** for reviewers, 4) External payment links for digital goods violating IAP rules, 5) Placeholder/beta text or broken links (`[VERIFY]` latest Apple Guidelines) | Verify online / official primary source when live |
| **Privacy Manifest & Purpose Strings** | Provide specific `NSCameraUsageDescription` / `NSLocationWhenInUseUsageDescription` explaining exact user benefit + `PrivacyInfo.xcprivacy` | Verify online / official primary source when live |
| **TestFlight Real-Device Pass** | Test fresh install on a real iPhone + iPad (if universal) on cellular & IPv6 | Verify online / official primary source when live |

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

1. **Avoid:** Submitting an app with Google Login and forgetting Sign in with Apple.
2. **Avoid:** Leaving `'Lorem ipsum'` or `'Coming soon'` buttons visible in review.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Top 5 Instant Rejection Triggers) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Submitting an app with Google Login and forgetting Sign in with Apple).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Apple App Store Submission & Rejection-Prevention Checklist — Summary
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
- **Related suite router:** Return to `faber-mobile` when the user's request shifts to another task inside Faber Mobile.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-appstore-prep` — *"Help me with apple app store submission & rejection-prevention checklist. Ask me the quick interactive questions first."*
- `/faber-appstore-prep` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-appstore-prep` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
