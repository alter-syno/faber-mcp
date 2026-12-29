---
name: faber-career
description: Entry point and router for Faber Career (10 specialist skills) — Career growth & freelancing: LinkedIn optimization, portfolio case studies, salary negotiation, cold outreach, promotion packets, 30-60-90 plans, perf reviews, freelance proposals, client onboarding, and career pivots.
---

# Faber Career Router (`faber-career`)

> **Category:** Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Zero fabricated metrics/titles/employers, verifiable impact bullets (Action + Context + Real Result), market-band transparency (`[VERIFY]`), professional direct tone.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Career growth & freelancing: LinkedIn optimization, portfolio case studies, salary negotiation, cold outreach, promotion packets, 30-60-90 plans, perf reviews, freelance proposals, client onboarding, and career pivots.

- **Built for:** job seekers, students, engineers, freelancers, and professionals advancing their career honestly using real experience.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-linkedin-opt` | High-Signal LinkedIn Profile Optimizer | Sharpens your headline, About section, and experience bullets using only your real skills and verifiable achievements. |
| `faber-portfolio-dev` | High-Signal Project Case Study Builder | Turns side projects, capstone apps, or client work into recruiter-ready case studies (Problem → Architecture → Trade-offs → Proof). |
| `faber-salary-neg` | Salary & Offer Negotiation Strategy & Scripts | Prepares realistic market-band anchors, total-comp comparisons, and calm counter-offer emails/scripts. |
| `faber-cold-outreach` | Short, Non-Spammy Recruiter, Mentor & Client Outreach | Writes 3–5 sentence personalized outreach messages that get real replies without sounding like a mass bot. |
| `faber-promo-case` | Brag Doc & Promotion Packet Builder | Organizes 6–12 months of real projects, impact, scope growth, and peer feedback into a compelling promotion case. |
| `faber-30-60-90` | Realistic 30-60-90 Day New-Role Onboarding Plan | Creates a structured first-90-days plan balancing listening/learning, early quick wins, and independent ownership. |
| `faber-perf-review` | Evidence-Based Self-Review & Peer-Review Writer | Drafts clear, balanced performance reviews grounded in concrete examples without awkward bragging or self-sabotage. |
| `faber-freelance-prop` | Freelance Scope, Milestone & Payment Proposal Builder | Writes clear, scope-protected proposals with deliverables, out-of-scope exclusions, revision caps, and milestone billing. |
| `faber-client-onboard` | Smooth Freelance Client Kickoff & Handoff Kit | Builds a clean kickoff questionnaire, communication rules, asset checklist, and handoff plan so client projects stay calm. |
| `faber-career-pivot` | Transferable-Skills Career Pivot & 90-Day Bridge Plan | Maps real existing skills to a target field, isolates the exact 3 credibility gaps, and builds a realistic 90-day transition plan. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-career` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Career task do you need?
1. `faber-linkedin-opt` — High-Signal LinkedIn Profile Optimizer
2. `faber-portfolio-dev` — High-Signal Project Case Study Builder
3. `faber-salary-neg` — Salary & Offer Negotiation Strategy & Scripts
4. `faber-cold-outreach` — Short, Non-Spammy Recruiter, Mentor & Client Outreach
5. `faber-promo-case` — Brag Doc & Promotion Packet Builder
6. `faber-30-60-90` — Realistic 30-60-90 Day New-Role Onboarding Plan
7. `faber-perf-review` — Evidence-Based Self-Review & Peer-Review Writer
8. `faber-freelance-prop` — Freelance Scope, Milestone & Payment Proposal Builder
9. `faber-client-onboard` — Smooth Freelance Client Kickoff & Handoff Kit
10. `faber-career-pivot` — Transferable-Skills Career Pivot & 90-Day Bridge Plan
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
- `/faber-career` — *"Help me choose the right Faber Career skill. Ask me quick interactive questions first."*
- `/faber-linkedin-opt` — *"Run high-signal linkedin profile optimizer with real verified baselines."*
- `/faber-career-pivot` — *"Walk me through transferable-skills career pivot & 90-day bridge plan step by step."*
