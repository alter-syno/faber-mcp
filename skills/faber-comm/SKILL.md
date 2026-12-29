---
name: faber-comm
description: Entry point and router for Faber Comm (10 specialist skills) — High-stakes communication: difficult talks, SBI feedback, conflict resolution, firm boundaries, BATNA negotiation, stakeholder alignment, 1:1 agendas, delegation briefs, accountable apologies, and pitch Q&A.
---

# Faber Comm Router (`faber-comm`)

> **Category:** Writing & Comms · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** SBI (Situation-Behavior-Impact) feedback, Harvard BATNA negotiation principles, Nonviolent Communication observation-vs-evaluation clarity, zero manipulative scripts.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
High-stakes communication: difficult talks, SBI feedback, conflict resolution, firm boundaries, BATNA negotiation, stakeholder alignment, 1:1 agendas, delegation briefs, accountable apologies, and pitch Q&A.

- **Built for:** leaders, teammates, freelancers, and everyday adults navigating high-stakes conversations, feedback, boundaries, and negotiations calmly.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-hard-talk` | Calm, Direct Script for Sensitive Conversations | Prepares an opening line, key facts, listening prompts, and calm exit lines for tough work or personal talks. |
| `faber-feedback-sbi` | Situation-Behavior-Impact (SBI) Constructive Feedback | Turns vague frustration into specific, actionable, fair feedback people can actually act on without shutting down. |
| `faber-conflict-res` | De-Escalation & Shared-Interest Conflict Resolution | Maps both sides' real underlying interests (beyond rigid positions) and builds a fair path to agreement. |
| `faber-boundary-set` | Polite, Firm Scope-Creep & Overwork Boundary Scripts | Protects your time, scope, and bandwidth with calm, trade-off-based pushback that keeps relationships strong. |
| `faber-negotiate` | BATNA, Anchor Range & Concession Strategy Sheet | Prepares a one-page negotiation playbook for contracts, vendors, leases, salaries, or partnerships. |
| `faber-stakeholder` | Managing-Up & Cross-Team Stakeholder Alignment | Crafts crisp executive updates and pre-alignment briefs so sponsors stay confident and zero surprises hit late. |
| `faber-1on1-prep` | High-Value 1:1 Agenda Builder (Zero Status-Report Waste) | Structures a focused 30-minute 1:1 covering blockers, alignment, feedback, and growth instead of reading Jira tickets aloud. |
| `faber-delegation` | Clear Delegation Brief & Check-In Plan | Hands off tasks cleanly with crystal-clear outcomes, constraints, authority level, and check-in timing — zero micromanaging or vague dumping. |
| `faber-apology-pro` | Accountable, Non-Defensive Mistake Recovery Message | Writes concise, credible apologies for missed deadlines, bugs, or missteps that rebuild trust fast. |
| `faber-pitch-qna` | Tough-Question Prep & 30-Second Answer Builder | Anticipates the 8–10 hardest skeptic questions for a thesis defense, investor pitch, or exec review and crafts sharp 30-second answers. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-comm` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Comm task do you need?
1. `faber-hard-talk` — Calm, Direct Script for Sensitive Conversations
2. `faber-feedback-sbi` — Situation-Behavior-Impact (SBI) Constructive Feedback
3. `faber-conflict-res` — De-Escalation & Shared-Interest Conflict Resolution
4. `faber-boundary-set` — Polite, Firm Scope-Creep & Overwork Boundary Scripts
5. `faber-negotiate` — BATNA, Anchor Range & Concession Strategy Sheet
6. `faber-stakeholder` — Managing-Up & Cross-Team Stakeholder Alignment
7. `faber-1on1-prep` — High-Value 1:1 Agenda Builder (Zero Status-Report Waste)
8. `faber-delegation` — Clear Delegation Brief & Check-In Plan
9. `faber-apology-pro` — Accountable, Non-Defensive Mistake Recovery Message
10. `faber-pitch-qna` — Tough-Question Prep & 30-Second Answer Builder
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
- `/faber-comm` — *"Help me choose the right Faber Comm skill. Ask me quick interactive questions first."*
- `/faber-hard-talk` — *"Run calm, direct script for sensitive conversations with real verified baselines."*
- `/faber-pitch-qna` — *"Walk me through tough-question prep & 30-second answer builder step by step."*
