# Faber QA Auto (`faber-qa-auto`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> Automated QA & testing engineering: risk-based test plans, unit test design, Playwright E2E, API contract testing, flaky-test elimination, k6 load testing, regression suites, bug triage, release gates, and test data.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-qa-auto`](./skills/faber-qa-auto/SKILL.md) | Faber QA Auto Router | Entry point that routes to the matching specialist skill |
| [`faber-test-plan`](./skills/faber-test-plan/SKILL.md) | Risk-Based Feature Test Plan & Coverage Matrix | Maps critical user journeys, boundary cases, permissions, and failure paths into a lean, high-signal test plan. |
| [`faber-unit-design`](./skills/faber-unit-design/SKILL.md) | High-Signal Unit Test Design (Zero Brittle Mocks) | Writes fast, readable AAA unit tests focused on observable behavior rather than private implementation details. |
| [`faber-e2e-playwright`](./skills/faber-e2e-playwright/SKILL.md) | Reliable Playwright E2E Architecture & Locator Guide | Builds fast, flake-free Playwright suites using role/label locators, Page Objects, isolated auth storageState, and CI trace artifacts. |
| [`faber-api-contract`](./skills/faber-api-contract/SKILL.md) | API Integration & Contract Testing Blueprint | Verifies HTTP status codes, response schemas, auth boundaries, and consumer-provider contracts automatically in CI. |
| [`faber-flaky-fix`](./skills/faber-flaky-fix/SKILL.md) | Systematic Flaky-Test Root-Cause & Quarantine Playbook | Diagnoses and permanently fixes intermittent CI failures (race conditions, shared state, wall clocks, network calls, animations). |
| [`faber-load-test`](./skills/faber-load-test/SKILL.md) | Realistic Load, Stress & Soak Testing Plan (k6 / Artillery) | Designs realistic traffic curves (ramp-up, steady peak, spike, soak) with strict SLO thresholds and safe non-prod execution. |
| [`faber-regression`](./skills/faber-regression/SKILL.md) | Lean Pre-Release Regression Suite & Smoke Checklist | Builds a fast 15-minute automated + manual sanity checklist covering revenue, auth, and core data paths before every deploy. |
| [`faber-bug-triage`](./skills/faber-bug-triage/SKILL.md) | High-Signal Bug Report, Severity & Root-Cause Triage | Turns vague 'it's broken' reports into reproducible, severity-ranked tickets with exact repro steps, env details, and owner routing. |
| [`faber-release-gate`](./skills/faber-release-gate/SKILL.md) | Go / No-Go Release Readiness & Rollout Gate | Evaluates test results, migrations, feature flags, monitoring, and rollback readiness into a clear Go / No-Go launch decision. |
| [`faber-test-data`](./skills/faber-test-data/SKILL.md) | Deterministic Test-Data Factories & Anonymized Fixtures | Designs clean factory builders, isolated seed states, and privacy-safe anonymized fixtures so tests never depend on fragile prod dumps. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-qa-auto`)
- **Local Installer:** Select `faber-qa-auto` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
