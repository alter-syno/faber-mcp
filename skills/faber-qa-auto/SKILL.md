---
name: faber-qa-auto
description: Entry point and router for Faber QA Auto (10 specialist skills) — Automated QA & testing engineering: risk-based test plans, unit test design, Playwright E2E, API contract testing, flaky-test elimination, k6 load testing, regression suites, bug triage, release gates, and test data.
---

# Faber QA Auto Router (`faber-qa-auto`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Testing Trophy (static + unit + integration + thin critical-path E2E), accessible user-facing locators, zero brittle CSS/XPath selectors.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Automated QA & testing engineering: risk-based test plans, unit test design, Playwright E2E, API contract testing, flaky-test elimination, k6 load testing, regression suites, bug triage, release gates, and test data.

- **Built for:** QA engineers and developers building reliable unit, contract, Playwright E2E, load-test, and release-gate automation.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-test-plan` | Risk-Based Feature Test Plan & Coverage Matrix | Maps critical user journeys, boundary cases, permissions, and failure paths into a lean, high-signal test plan. |
| `faber-unit-design` | High-Signal Unit Test Design (Zero Brittle Mocks) | Writes fast, readable AAA unit tests focused on observable behavior rather than private implementation details. |
| `faber-e2e-playwright` | Reliable Playwright E2E Architecture & Locator Guide | Builds fast, flake-free Playwright suites using role/label locators, Page Objects, isolated auth storageState, and CI trace artifacts. |
| `faber-api-contract` | API Integration & Contract Testing Blueprint | Verifies HTTP status codes, response schemas, auth boundaries, and consumer-provider contracts automatically in CI. |
| `faber-flaky-fix` | Systematic Flaky-Test Root-Cause & Quarantine Playbook | Diagnoses and permanently fixes intermittent CI failures (race conditions, shared state, wall clocks, network calls, animations). |
| `faber-load-test` | Realistic Load, Stress & Soak Testing Plan (k6 / Artillery) | Designs realistic traffic curves (ramp-up, steady peak, spike, soak) with strict SLO thresholds and safe non-prod execution. |
| `faber-regression` | Lean Pre-Release Regression Suite & Smoke Checklist | Builds a fast 15-minute automated + manual sanity checklist covering revenue, auth, and core data paths before every deploy. |
| `faber-bug-triage` | High-Signal Bug Report, Severity & Root-Cause Triage | Turns vague 'it's broken' reports into reproducible, severity-ranked tickets with exact repro steps, env details, and owner routing. |
| `faber-release-gate` | Go / No-Go Release Readiness & Rollout Gate | Evaluates test results, migrations, feature flags, monitoring, and rollback readiness into a clear Go / No-Go launch decision. |
| `faber-test-data` | Deterministic Test-Data Factories & Anonymized Fixtures | Designs clean factory builders, isolated seed states, and privacy-safe anonymized fixtures so tests never depend on fragile prod dumps. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-qa-auto` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber QA Auto task do you need?
1. `faber-test-plan` — Risk-Based Feature Test Plan & Coverage Matrix
2. `faber-unit-design` — High-Signal Unit Test Design (Zero Brittle Mocks)
3. `faber-e2e-playwright` — Reliable Playwright E2E Architecture & Locator Guide
4. `faber-api-contract` — API Integration & Contract Testing Blueprint
5. `faber-flaky-fix` — Systematic Flaky-Test Root-Cause & Quarantine Playbook
6. `faber-load-test` — Realistic Load, Stress & Soak Testing Plan (k6 / Artillery)
7. `faber-regression` — Lean Pre-Release Regression Suite & Smoke Checklist
8. `faber-bug-triage` — High-Signal Bug Report, Severity & Root-Cause Triage
9. `faber-release-gate` — Go / No-Go Release Readiness & Rollout Gate
10. `faber-test-data` — Deterministic Test-Data Factories & Anonymized Fixtures
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-qa-auto` — *"Help me choose the right Faber QA Auto skill. Ask me quick interactive questions first."*
- `/faber-test-plan` — *"Run risk-based feature test plan & coverage matrix with real verified baselines."*
- `/faber-test-data` — *"Walk me through deterministic test-data factories & anonymized fixtures step by step."*
