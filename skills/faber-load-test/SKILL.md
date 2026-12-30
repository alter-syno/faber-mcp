---
name: faber-load-test
description: Designs realistic traffic curves (ramp-up, steady peak, spike, soak) with strict SLO thresholds and safe non-prod execution. Part of Faber QA Auto (Programming & Engineering).
---

# Realistic Load, Stress & Soak Testing Plan (k6 / Artillery) (`faber-load-test`)

> **Suite:** Faber QA Auto · **Category:** Programming & Engineering · **Standards:** Testing Trophy (static + unit + integration + thin critical-path E2E), accessible user-facing locators, zero brittle CSS/XPath selectors.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Designs realistic traffic curves (ramp-up, steady peak, spike, soak) with strict SLO thresholds and safe non-prod execution.

- **Target audience:** QA engineers and developers building reliable unit, contract, Playwright E2E, load-test, and release-gate automation.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Realistic Load, Stress & Soak Testing Plan (k6 / Artillery):
1. Target endpoints & expected peak concurrent users / RPS: ____
2. Tool (k6 / Artillery / Locust / wrk): ____
3. Environment (staging only — NEVER unapproved prod!): ____
4. SLO thresholds (p95 latency, error rate < 0.1%): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target endpoints & expected peak concurrent users / RPS | Required before finalizing | Ask once if missing |
| 2 | Tool (k6 / Artillery / Locust / wrk) | Required before finalizing | Ask once if missing |
| 3 | Environment (staging only — NEVER unapproved prod!) | Required before finalizing | Ask once if missing |
| 4 | SLO thresholds (p95 latency, error rate < 0.1%) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Model Real User Mix** | Include realistic think-time (`sleep`), auth headers, mixed read/write ratios, and varied IDs (not hammering 1 cached row!) | Verify online / official primary source when live |
| **4 Test Profiles** | **Smoke** (1–5 VUs sanity), **Load** (expected peak), **Stress** (find breaking point), **Soak** (2–4 hrs for memory/connection leaks) | Verify online / official primary source when live |
| **Watch Server Metrics Simultaneously** | Correlate k6 latency curves with CPU, RAM, DB connection pool, and GC metrics — latency alone doesn't tell you WHY it broke | Verify online / official primary source when live |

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

1. **Avoid:** Load-testing production without warning or isolating 3rd-party webhooks/emails.
2. **Avoid:** Hammering one single cached `GET /health` URL and claiming the app handles 10k RPS.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Model Real User Mix) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Load-testing production without warning or isolating 3rd-party webhooks/emails).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Realistic Load, Stress & Soak Testing Plan (k6 / Artillery) — Summary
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
- **Related suite router:** Return to `faber-qa-auto` when the user's request shifts to another task inside Faber QA Auto.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-load-test` — *"Help me with realistic load, stress & soak testing plan (k6 / artillery). Ask me the quick interactive questions first."*
- `/faber-load-test` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-load-test` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
