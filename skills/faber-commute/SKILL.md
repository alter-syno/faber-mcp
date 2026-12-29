---
name: faber-commute
description: Entry point and router for Faber Commute (10 specialist skills) — Everyday getting-around ops: route comparisons, compact commute kits, road-trip plans, fair fuel splits, rain/flood commutes, late-night safety, airport flows, parking plans, ride safety, and lost-bag claims.
---

# Faber Commute Router (`faber-commute`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Practical safety habits (live location sharing, plate/driver check, flood avoidance), transparent fuel/toll split math, official airline/transit verification (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday getting-around ops: route comparisons, compact commute kits, road-trip plans, fair fuel splits, rain/flood commutes, late-night safety, airport flows, parking plans, ride safety, and lost-bag claims.

- **Built for:** daily commuters, road-trippers, rideshare users, and air travelers getting around safely, calmly, and on budget.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-route-plan` | Rush-Hour Commute Route & Mode Comparator | Compares 2–4 real commute options (train, bus, car, moto, carpool, shifted departure) by door-to-door time, monthly cost, and stress. |
| `faber-commute-kit` | Compact Everyday Commute Bag Essentials | Curates a lightweight, zero-bloat daily bag kit covering rain, dead phone, minor headaches, and surprise delays. |
| `faber-roadtrip-plan` | Safe Road-Trip Stops, Offline Maps & Car Prep Plan | Plans realistic driving legs, fuel/rest stops, toll RFID/cash prep, and quick pre-trip tire/fluid checks. |
| `faber-fuel-split` | Fair Group Road-Trip Gas, Toll & Parking Split Calculator | Calculates transparent, drama-free per-person road-trip shares with exact math and optional driver-wear adjustment. |
| `faber-rain-commute` | Heavy-Rain & Flood-Safe Commute Survival Plan | Protects laptops/phones, prevents soaked shoes, and sets clear flood-safety and stranded-commute fallback rules. |
| `faber-night-safe` | Practical Late-Night Transit & Rideshare Safety Routine | Sets calm, repeatable personal safety habits for late-night shifts, airport arrivals, and evening commutes. |
| `faber-airport-flow` | Calm Airport Check-In, Security & Gate Timing Plan | Maps exact arrival buffers, online check-in, security-tray prep, and gate boarding flow so you never sprint down Terminal 3. |
| `faber-parking-plan` | Mall, Event & Airport Parking Strategy & Exit Saver | Cuts circling time, prevents 'where did I park?' panic, and avoids 45-minute post-concert garage gridlock. |
| `faber-ride-safety` | Rideshare, Taxi, Carpool & Long-Distance Bus Safety Check | Covers practical safety checks for Grab/Uber, metered cabs, provincial buses, and carpools. |
| `faber-luggage-claim` | Lost or Delayed Airline Baggage Claim & Compensation Kit | Walks through exact airport-desk PIR filing, essential-purchase receipts, and Montreal Convention/airline reimbursement claims. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-commute` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Commute task do you need?
1. `faber-route-plan` — Rush-Hour Commute Route & Mode Comparator
2. `faber-commute-kit` — Compact Everyday Commute Bag Essentials
3. `faber-roadtrip-plan` — Safe Road-Trip Stops, Offline Maps & Car Prep Plan
4. `faber-fuel-split` — Fair Group Road-Trip Gas, Toll & Parking Split Calculator
5. `faber-rain-commute` — Heavy-Rain & Flood-Safe Commute Survival Plan
6. `faber-night-safe` — Practical Late-Night Transit & Rideshare Safety Routine
7. `faber-airport-flow` — Calm Airport Check-In, Security & Gate Timing Plan
8. `faber-parking-plan` — Mall, Event & Airport Parking Strategy & Exit Saver
9. `faber-ride-safety` — Rideshare, Taxi, Carpool & Long-Distance Bus Safety Check
10. `faber-luggage-claim` — Lost or Delayed Airline Baggage Claim & Compensation Kit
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
- `/faber-commute` — *"Help me choose the right Faber Commute skill. Ask me quick interactive questions first."*
- `/faber-route-plan` — *"Run rush-hour commute route & mode comparator with real verified baselines."*
- `/faber-luggage-claim` — *"Walk me through lost or delayed airline baggage claim & compensation kit step by step."*
