---
name: faber-product
description: Entry point and router for Faber Product (10 specialist skills) — Product management & strategy: crisp PRDs, INVEST stories, roadmaps, competitor tear-downs, pricing tiers, churn diagnosis, onboarding audits, A/B tests, release notes, and KPI trees.
---

# Faber Product Router (`faber-product`)

> **Category:** Product & Data · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** INVEST user stories, Gherkin Given/When/Then, Now-Next-Later roadmaps, statistical A/B power & guardrails, North-Star metric trees.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Product management & strategy: crisp PRDs, INVEST stories, roadmaps, competitor tear-downs, pricing tiers, churn diagnosis, onboarding audits, A/B tests, release notes, and KPI trees.

- **Built for:** product managers, indie hackers, founders, and designers shipping focused products with clear evidence.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-prd-write` | Crisp 1-Page Product Requirements Document (PRD) | Writes tight, engineering-ready PRDs with problem evidence, explicit non-goals, user flows, edge cases, and measurable success metrics. |
| `faber-user-story` | INVEST User Stories & Gherkin Acceptance Criteria | Breaks epics into thin, vertical, testable user stories with crisp Given/When/Then acceptance criteria. |
| `faber-roadmap` | Now / Next / Later Outcome Roadmap Builder | Structures realistic product roadmaps anchored to outcomes, team capacity, and explicit trade-offs. |
| `faber-comp-audit` | Evidence-Based Competitor Tear-Down & Positioning Map | Compares 2–5 real competitors on pricing, target ICP, workflows, gaps, and differentiation using verified live info. |
| `faber-pricing-tier` | SaaS & Product Packaging & Pricing Tier Designer | Designs clear Free/Pro/Team tiers anchored to a real value metric without confusing feature gates. |
| `faber-churn-diag` | Retention & Churn Root-Cause Audit | Diagnoses voluntary vs involuntary churn by cohort/stage and prioritizes high-leverage retention fixes. |
| `faber-onboarding` | First-5-Minutes Activation & Friction Audit | Maps every click/field between signup and the user's 'Aha!' moment to cut drop-off sharply. |
| `faber-ab-test` | A/B Experiment Brief, Sample-Size & Guardrail Spec | Designs clean experiments with falsifiable hypotheses, required sample size, primary + guardrail metrics, and stop rules. |
| `faber-release-note` | Clear User-Facing Release Notes & Launch Changelog | Turns raw git commits and PRs into crisp, benefit-first release notes users actually read. |
| `faber-kpi-tree` | North-Star Metric & Input-Driver KPI Tree | Connects a single measurable North-Star outcome to controllable product, growth, and retention input levers. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-product` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Product task do you need?
1. `faber-prd-write` — Crisp 1-Page Product Requirements Document (PRD)
2. `faber-user-story` — INVEST User Stories & Gherkin Acceptance Criteria
3. `faber-roadmap` — Now / Next / Later Outcome Roadmap Builder
4. `faber-comp-audit` — Evidence-Based Competitor Tear-Down & Positioning Map
5. `faber-pricing-tier` — SaaS & Product Packaging & Pricing Tier Designer
6. `faber-churn-diag` — Retention & Churn Root-Cause Audit
7. `faber-onboarding` — First-5-Minutes Activation & Friction Audit
8. `faber-ab-test` — A/B Experiment Brief, Sample-Size & Guardrail Spec
9. `faber-release-note` — Clear User-Facing Release Notes & Launch Changelog
10. `faber-kpi-tree` — North-Star Metric & Input-Driver KPI Tree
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
- `/faber-product` — *"Help me choose the right Faber Product skill. Ask me quick interactive questions first."*
- `/faber-prd-write` — *"Run crisp 1-page product requirements document (prd) with real verified baselines."*
- `/faber-kpi-tree` — *"Walk me through north-star metric & input-driver kpi tree step by step."*
