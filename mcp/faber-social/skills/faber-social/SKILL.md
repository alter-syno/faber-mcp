---
name: faber-social
description: Entry point and router for Faber Social (10 specialist skills) — Real-life messaging & etiquette: tone checks, non-cliché congrats & condolences, graceful RSVPs, group plans, polite favors, kind declines, neighbor notes, dates, and family coordination.
---

# Faber Social Router (`faber-social`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Human non-cliché tone, zero robotic corporate phrasing, cultural/language respect (English/Filipino/Taglish adaptable), short-message clarity.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Real-life messaging & etiquette: tone checks, non-cliché congrats & condolences, graceful RSVPs, group plans, polite favors, kind declines, neighbor notes, dates, and family coordination.

- **Built for:** anyone writing tricky everyday texts, replies, invitations, sympathies, declines, or coordinating family and friends with warmth and clarity.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-msg-tone` | Text & Email Tone Checker Before You Hit Send | Checks if a draft message sounds harsh, passive-aggressive, needy, or confusing and offers 2–3 natural rewrites. |
| `faber-congrats-note` | Genuine Wedding, Graduation, Birthday & Milestone Notes | Writes warm, specific congratulatory messages and cards grounded in real details — zero Hallmark clichés. |
| `faber-condolence` | Warm, Respectful Sympathy & Condolence Messages | Helps write sincere, gentle messages after a loss, illness, or hard setback without awkward platitudes. |
| `faber-rsvp-reply` | Graceful RSVP Accept, Decline & Running-Late Replies | Drafts clear, considerate replies for weddings, parties, dinners, and last-minute schedule changes. |
| `faber-group-plan` | Chaos-Free Group Outing, Dinner & Bill-Split Coordinator | Turns messy 30-message group chats into a clean 2-option poll, finalized plan, and fair bill-split summary. |
| `faber-favor-ask` | Polite, Low-Pressure Favor, Referral & Extension Requests | Writes clear, respectful asks that make it easy for the other person to say yes — or comfortably say no. |
| `faber-polite-no` | Kind, Firm Declines for Invites, Loans & Extra Work | Crafts respectful, guilt-free 'no' messages for unwanted invitations, money loans, or boundary-pushing requests. |
| `faber-neighbor-msg` | Calm, Friendly Neighbor & Roommate Issue Messages | Addresses noise, parking, pets, trash, or shared-area friction neighbor-to-neighbor without starting a war. |
| `faber-date-plan` | Thoughtful, Budget-Friendly Date & Anniversary Planner | Plans memorable, low-stress dates tailored to both people's vibe, budget, weather, and travel time. |
| `faber-family-coord` | Family Gathering, Potluck & Holiday Logistics Planner | Organizes guest counts, potluck dish assignments, budgets, and hosting timelines so one person doesn't burn out doing everything. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-social` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Social task do you need?
1. `faber-msg-tone` — Text & Email Tone Checker Before You Hit Send
2. `faber-congrats-note` — Genuine Wedding, Graduation, Birthday & Milestone Notes
3. `faber-condolence` — Warm, Respectful Sympathy & Condolence Messages
4. `faber-rsvp-reply` — Graceful RSVP Accept, Decline & Running-Late Replies
5. `faber-group-plan` — Chaos-Free Group Outing, Dinner & Bill-Split Coordinator
6. `faber-favor-ask` — Polite, Low-Pressure Favor, Referral & Extension Requests
7. `faber-polite-no` — Kind, Firm Declines for Invites, Loans & Extra Work
8. `faber-neighbor-msg` — Calm, Friendly Neighbor & Roommate Issue Messages
9. `faber-date-plan` — Thoughtful, Budget-Friendly Date & Anniversary Planner
10. `faber-family-coord` — Family Gathering, Potluck & Holiday Logistics Planner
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
- `/faber-social` — *"Help me choose the right Faber Social skill. Ask me quick interactive questions first."*
- `/faber-msg-tone` — *"Run text & email tone checker before you hit send with real verified baselines."*
- `/faber-family-coord` — *"Walk me through family gathering, potluck & holiday logistics planner step by step."*
