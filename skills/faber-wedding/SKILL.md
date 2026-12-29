---
name: faber-wedding
description: Entry point and router for Faber Wedding (10 specialist skills) — Practical wedding planning: line-item budgets, 12-month & day-of timelines, sincere vows, wedding toasts, vendor vetting, guest-list math, drama-free seating, entourage sheets, final-week kits, and honeymoons.
---

# Faber Wedding Router (`faber-wedding`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact budget + 15% contingency math, realistic vendor timelines, genuine non-cliché vows/speeches, clear contract checklists.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Practical wedding planning: line-item budgets, 12-month & day-of timelines, sincere vows, wedding toasts, vendor vetting, guest-list math, drama-free seating, entourage sheets, final-week kits, and honeymoons.

- **Built for:** engaged couples, wedding parties, and families planning meaningful, debt-free, low-drama weddings.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-wed-budget` | Realistic Wedding Budget with Hidden-Fee & 15% Buffer Math | Breaks total wedding budget into honest category caps, exposes hidden service/corkage/crew-meal fees, and prevents post-wedding debt. |
| `faber-wed-timeline` | 12-Month Milestone & Hour-by-Hour Wedding-Day Run Sheet | Builds both a calm monthly planning schedule and a realistic wedding-day minute-by-minute run sheet with travel/photo buffers. |
| `faber-vow-write` | Sincere, Personal Wedding Vows (Zero Clichés) | Helps craft authentic 1.5–2 minute wedding vows built from real moments, humor, and concrete promises. |
| `faber-speech-toast` | Best Man, Maid of Honor & Parent 2–3 Minute Wedding Toast | Writes warm, crowd-friendly wedding toasts that celebrate BOTH partners cleanly in under 3 minutes. |
| `faber-wed-vendors` | Wedding Vendor Comparison & Contract Red-Flag Checklist | Compares 2–4 quotes for venues, caterers, photo/video, HMUA, or coordinators on hidden clauses and backup plans. |
| `faber-wed-guestlist` | Guest-List Headcount Math, Plus-One & Capacity Guide | Balances venue caps, family allocations, realistic RSVP decline rates, and polite boundary scripts for no-kids or limited plus-ones. |
| `faber-wed-seating` | Drama-Free Reception Table Seating Planner | Groups guests thoughtfully by shared interests, accessibility, kids/seniors, and avoiding awkward ex/family friction. |
| `faber-wed-entourage` | Entourage Duties, Dress-Code & Rehearsal Brief | Produces a clean 1-page guide for bridesmaids, groomsmen, and principal sponsors covering call times, attire, and exact roles. |
| `faber-wed-checklist` | Final 7-Day Wedding Countdown & Emergency Kit | Covers final vendor confirmations, labeled cash/tip envelopes, dress steaming, and a compact day-of fix-it bag. |
| `faber-honeymoon` | Zero-Burnout Post-Wedding Honeymoon Planner | Plans a restorative, unhurried honeymoon with built-in sleep recovery after the wedding whirlwind. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-wedding` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Wedding task do you need?
1. `faber-wed-budget` — Realistic Wedding Budget with Hidden-Fee & 15% Buffer Math
2. `faber-wed-timeline` — 12-Month Milestone & Hour-by-Hour Wedding-Day Run Sheet
3. `faber-vow-write` — Sincere, Personal Wedding Vows (Zero Clichés)
4. `faber-speech-toast` — Best Man, Maid of Honor & Parent 2–3 Minute Wedding Toast
5. `faber-wed-vendors` — Wedding Vendor Comparison & Contract Red-Flag Checklist
6. `faber-wed-guestlist` — Guest-List Headcount Math, Plus-One & Capacity Guide
7. `faber-wed-seating` — Drama-Free Reception Table Seating Planner
8. `faber-wed-entourage` — Entourage Duties, Dress-Code & Rehearsal Brief
9. `faber-wed-checklist` — Final 7-Day Wedding Countdown & Emergency Kit
10. `faber-honeymoon` — Zero-Burnout Post-Wedding Honeymoon Planner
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
- `/faber-wedding` — *"Help me choose the right Faber Wedding skill. Ask me quick interactive questions first."*
- `/faber-wed-budget` — *"Run realistic wedding budget with hidden-fee & 15% buffer math with real verified baselines."*
- `/faber-honeymoon` — *"Walk me through zero-burnout post-wedding honeymoon planner step by step."*
