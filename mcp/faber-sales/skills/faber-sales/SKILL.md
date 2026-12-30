---
name: faber-sales
description: Entry point and router for Faber Sales (10 specialist skills) — Consultative B2B & freelance sales: discovery calls, calm objection handling, tailored demos, non-spammy follow-ups, qualification, pipeline reviews, renewals, upsells, RFP replies, and win/loss reviews.
---

# Faber Sales Router (`faber-sales`)

> **Category:** Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Consultative listening (70/30 prospect-to-rep ratio), zero sleazy pressure tactics, concrete mutual action plans, clear next steps.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Consultative B2B & freelance sales: discovery calls, calm objection handling, tailored demos, non-spammy follow-ups, qualification, pipeline reviews, renewals, upsells, RFP replies, and win/loss reviews.

- **Built for:** founders, freelancers, agency owners, and B2B reps running calm, consultative discovery calls, clean demos, and honest deal pipelines.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-disc-call` | Consultative Discovery Call Question Playbook | Prepares 8–10 open, diagnostic questions that uncover real business pain, cost of inaction, decision process, and timeline naturally. |
| `faber-obj-handle` | Calm, Non-Pushy Sales Objection Response Guide | Handles price, timing, competitor, 'need to ask my boss', and 'we built it in-house' objections with empathy and concrete proof. |
| `faber-demo-flow` | Tailored 15-Minute Product Demo Flow (Zero Feature Dump) | Structures a sharp 'Tell → Show → Confirm' demo mapped strictly to the prospect's top 3 discovered pains. |
| `faber-follow-cad` | Polite, High-Reply Sales Follow-Up Sequence | Writes 4 concise, value-adding follow-up messages after a call or proposal — zero guilt-tripping or 'just bumping this to the top of your inbox!'. |
| `faber-qual-bant` | Fast Deal Qualification Scorecard (Pain, Authority, Budget, Timing) | Scores inbound/outbound leads honestly in 5 minutes so you spend energy on real buyers and stop chasing polite tire-kickers. |
| `faber-deal-review` | Honest Deal & Pipeline Hygiene Review | Audits stuck deals objectively to separate real closing opportunities from 'happy-ears' pipeline zombies. |
| `faber-renewal-play` | Proactive Client Renewal & Churn-Prevention Playbook | Starts renewal value-reviews 60–90 days early with concrete ROI summaries so renewals close smoothly without last-minute surprises. |
| `faber-upsell-map` | Value-Led Account Expansion & Upsell Planner | Identifies natural, genuinely helpful expansion triggers (new team, higher volume, Phase-2 feature) for happy existing clients. |
| `faber-rfp-reply` | Crisp RFP / Vendor Questionnaire Response Builder | Organizes RFP/security/vendor responses cleanly with a Go/No-Go bid check, compliance matrix, and zero bloated boilerplate. |
| `faber-lost-deal` | Objective Win/Loss Debrief & Messaging Upgrade | Extracts real buyer truth from won and lost deals (product gap vs price vs trust vs status quo) and turns it into concrete fixes. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-sales` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Sales task do you need?
1. `faber-disc-call` — Consultative Discovery Call Question Playbook
2. `faber-obj-handle` — Calm, Non-Pushy Sales Objection Response Guide
3. `faber-demo-flow` — Tailored 15-Minute Product Demo Flow (Zero Feature Dump)
4. `faber-follow-cad` — Polite, High-Reply Sales Follow-Up Sequence
5. `faber-qual-bant` — Fast Deal Qualification Scorecard (Pain, Authority, Budget, Timing)
6. `faber-deal-review` — Honest Deal & Pipeline Hygiene Review
7. `faber-renewal-play` — Proactive Client Renewal & Churn-Prevention Playbook
8. `faber-upsell-map` — Value-Led Account Expansion & Upsell Planner
9. `faber-rfp-reply` — Crisp RFP / Vendor Questionnaire Response Builder
10. `faber-lost-deal` — Objective Win/Loss Debrief & Messaging Upgrade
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
- `/faber-sales` — *"Help me choose the right Faber Sales skill. Ask me quick interactive questions first."*
- `/faber-disc-call` — *"Run consultative discovery call question playbook with real verified baselines."*
- `/faber-lost-deal` — *"Walk me through objective win/loss debrief & messaging upgrade step by step."*
