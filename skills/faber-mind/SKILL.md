---
name: faber-mind
description: Entry point and router for Faber Mind (10 specialist skills) — Grounded everyday clarity (non-clinical): brain dumps, worry sorting, 10-10-10 decisions, burnout resets, digital detox, realistic mornings, reflection, habit resets, Sunday prep, and overthinking breakers.
---

# Faber Mind Router (`faber-mind`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Non-clinical everyday reflection & stress-management ergonomics; immediate crisis-resource escalation if user expresses self-harm or severe mental-health crisis.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Grounded everyday clarity (non-clinical): brain dumps, worry sorting, 10-10-10 decisions, burnout resets, digital detox, realistic mornings, reflection, habit resets, Sunday prep, and overthinking breakers.

- **Built for:** anyone dealing with everyday stress, mental clutter, overthinking, burnout, or habit slips seeking grounded, practical clarity (non-clinical).
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-brain-dump` | 5-Minute Crowded-Head Brain Dump Sorter | Takes everything swirling in your head and sorts it cleanly into Now, Later, Waiting, and Let Go so your mind can breathe. |
| `faber-worry-sort` | Circle-of-Control Worry Sorter | Separates what you can actually influence today from hypotheticals and other people's reactions. |
| `faber-decision-coin` | 10-10-10 & Regret-Minimization Personal Decision Helper | Walks through tough everyday personal choices clearly across 10 minutes, 10 months, and 10 years without deciding for you. |
| `faber-burnout-check` | Overload Check & Gentle 7-Day Recovery Reset | Identifies practical sources of exhaustion (overwork, zero boundaries, sleep debt, relentless urgency) and designs a realistic 7-day decompression. |
| `faber-digital-detox` | Realistic Phone-Scrolling & Notification Reduction Plan | Cuts mindless doomscrolling using environment friction instead of fragile willpower. |
| `faber-morning-start` | Realistic 15-Minute Morning Routine Builder | Designs a simple, low-friction morning sequence matched to your actual wake time, commute, and energy — zero 5 AM hustle myths. |
| `faber-gratitude-log` | Specific, Non-Cheesy Evening Reflection & Wins Log | Guides a crisp 3-minute evening wind-down focusing on concrete moments, small wins, and one lesson — zero toxic positivity. |
| `faber-habit-reset` | Guilt-Free Broken-Habit Restart Plan | Gets a stalled habit (reading, walking, studying, budgeting) back on track cleanly without 'all-or-nothing' perfectionism. |
| `faber-sunday-prep` | 30-Minute Sunday Reset for a Calm Week Ahead | Runs a fast, repeatable weekly prep across calendar, clothes, meals, bag, and top 3 priorities so Monday morning feels effortless. |
| `faber-overthink-stop` | Fast Grounding & Overthinking Circuit-Breaker | Interrupts repetitive mental loops with a concrete 3-step reality check and immediate action-or-park choice (non-clinical). |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-mind` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Mind task do you need?
1. `faber-brain-dump` — 5-Minute Crowded-Head Brain Dump Sorter
2. `faber-worry-sort` — Circle-of-Control Worry Sorter
3. `faber-decision-coin` — 10-10-10 & Regret-Minimization Personal Decision Helper
4. `faber-burnout-check` — Overload Check & Gentle 7-Day Recovery Reset
5. `faber-digital-detox` — Realistic Phone-Scrolling & Notification Reduction Plan
6. `faber-morning-start` — Realistic 15-Minute Morning Routine Builder
7. `faber-gratitude-log` — Specific, Non-Cheesy Evening Reflection & Wins Log
8. `faber-habit-reset` — Guilt-Free Broken-Habit Restart Plan
9. `faber-sunday-prep` — 30-Minute Sunday Reset for a Calm Week Ahead
10. `faber-overthink-stop` — Fast Grounding & Overthinking Circuit-Breaker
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
- `/faber-mind` — *"Help me choose the right Faber Mind skill. Ask me quick interactive questions first."*
- `/faber-brain-dump` — *"Run 5-minute crowded-head brain dump sorter with real verified baselines."*
- `/faber-overthink-stop` — *"Walk me through fast grounding & overthinking circuit-breaker step by step."*
