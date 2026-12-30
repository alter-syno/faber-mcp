---
name: faber-freelance
description: Entry point and router for Faber Freelance (10 specialist skills) — Solo-studio & consulting ops: monthly retainers, scope-change orders, true hourly/project rate math, crisp SOWs, kickoff docs, client red-flag triage, clean offboarding, capacity planning, subcontractors, and tax reserves.
---

# Faber Freelance Router (`faber-freelance`)

> **Category:** Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact billable-utilization rate math, written change-order boundaries, non-legal contract/tax-reserve hygiene (`[VERIFY]` local tax law).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Solo-studio & consulting ops: monthly retainers, scope-change orders, true hourly/project rate math, crisp SOWs, kickoff docs, client red-flag triage, clean offboarding, capacity planning, subcontractors, and tax reserves.

- **Built for:** independent developers, designers, writers, consultants, and small agencies running profitable retainers, scopes, rates, and clean handoffs.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-retainer-op` | Sustainable Monthly Retainer Structure & Rollover Rules | Designs predictable monthly advisory or execution retainers with clear deliverables, response SLAs, and anti-burnout boundaries. |
| `faber-scope-chg` | Polite, Firm Scope-Creep & Change-Order Builder | Turns 'quick little extra tweaks' into calm, professional Change Orders with exact cost and timeline impact — zero awkwardness. |
| `faber-rate-calc` | True Freelance Hourly, Day & Project Rate Calculator | Computes your real sustainable minimum rate from target take-home income, non-billable admin time, taxes, healthcare/PTO, and overhead. |
| `faber-sow-draft` | Bulletproof 1-Page Statement of Work (SOW) Draft | Drafts clear deliverables, exclusions, revision caps, client-input deadlines, payment milestones, and IP-transfer triggers (non-legal template). |
| `faber-kickoff-doc` | Smooth Client Project Kickoff & Access Checklist | Collects logins, brand assets, decision-maker signoff, communication channels, and milestone dates cleanly on Day 1. |
| `faber-client-red` | Pre-Signing Client Red-Flag & Fit Diagnostic | Scores prospective clients honestly before you sign so you avoid nightmare projects, scope traps, and non-payers. |
| `faber-handoff-end` | 5-Star Project Offboarding, Handoff & Testimonial Kit | Closes projects cleanly with organized credentials/docs, 14-day bug-warranty window, final invoice, and an effortless testimonial/referral ask. |
| `faber-agency-cap` | Freelancer & Small-Agency Weekly Capacity Planner | Maps active projects, retainers, admin time, and buffer against real available hours so you stop overbooking and missing deadlines. |
| `faber-subcon-vet` | Safe Subcontractor Briefing, QA & Margin Checklist | Helps solo consultants delegate work cleanly to trusted subcontractors with clear briefs, IP assignment, QA buffers, and healthy margin. |
| `faber-tax-reserve` | Simple Freelance Tax-Reserve & Profit-First Cashflow Split | Sets up an automatic per-invoice percentage split (Taxes / Operating / Owner Pay / Emergency Buffer) so tax season never blindsides you (not CPA advice). |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-freelance` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Freelance task do you need?
1. `faber-retainer-op` — Sustainable Monthly Retainer Structure & Rollover Rules
2. `faber-scope-chg` — Polite, Firm Scope-Creep & Change-Order Builder
3. `faber-rate-calc` — True Freelance Hourly, Day & Project Rate Calculator
4. `faber-sow-draft` — Bulletproof 1-Page Statement of Work (SOW) Draft
5. `faber-kickoff-doc` — Smooth Client Project Kickoff & Access Checklist
6. `faber-client-red` — Pre-Signing Client Red-Flag & Fit Diagnostic
7. `faber-handoff-end` — 5-Star Project Offboarding, Handoff & Testimonial Kit
8. `faber-agency-cap` — Freelancer & Small-Agency Weekly Capacity Planner
9. `faber-subcon-vet` — Safe Subcontractor Briefing, QA & Margin Checklist
10. `faber-tax-reserve` — Simple Freelance Tax-Reserve & Profit-First Cashflow Split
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
- `/faber-freelance` — *"Help me choose the right Faber Freelance skill. Ask me quick interactive questions first."*
- `/faber-retainer-op` — *"Run sustainable monthly retainer structure & rollover rules with real verified baselines."*
- `/faber-tax-reserve` — *"Walk me through simple freelance tax-reserve & profit-first cashflow split step by step."*
