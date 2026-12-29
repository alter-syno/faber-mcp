---
name: faber-travel
description: Entry point and router for Faber Travel (10 specialist skills) — Stress-free trip planning: neighborhood itineraries, visa prep, airline-weight packing, all-in flight comparisons, daily budgets, local transit, solo safety, layovers, jet lag, and offline trip backups.
---

# Faber Travel Router (`faber-travel`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Official embassy/airline verification (`[VERIFY]` live visa/baggage rules), neighborhood-clustered pacing, IATA 100 ml / lithium battery rules.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Stress-free trip planning: neighborhood itineraries, visa prep, airline-weight packing, all-in flight comparisons, daily budgets, local transit, solo safety, layovers, jet lag, and offline trip backups.

- **Built for:** families, solo travelers, and budget explorers planning realistic, low-stress domestic or international trips.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-itinerary` | Neighborhood-Clustered Day-by-Day Trip Itinerary | Groups sights, meals, and rest breaks geographically so you spend your trip exploring instead of stuck in cross-town traffic. |
| `faber-visa-prep` | Tourist Visa Document Checklist & Timeline Builder | Organizes financial, employment, itinerary, and passport requirements cleanly ahead of embassy/VFS appointments (not legal immigration advice). |
| `faber-pack-list` | Weather, Activity & Airline-Weight Packing List | Builds a tight, zero-bloat packing checklist matched to forecast temperatures, airline carry-on limits, and laundry access. |
| `faber-flight-cmp` | True All-In Flight Cost & Layover Comparator | Compares 2–4 flight options honestly by adding baggage fees, seat fees, airport transfers, and risky connection times. |
| `faber-travel-budget` | Realistic Daily Travel Budget & Emergency-Buffer Planner | Estimates lodging, local transit, meals, tickets, SIM/eSIM, and a 15% contingency buffer in local + home currency. |
| `faber-transit-nav` | Local Metro, Airport Train & Offline-Map Setup Guide | Maps the fastest airport-to-hotel transfer, IC/transit cards, rideshare apps, and offline navigation before you land. |
| `faber-solo-safety` | Practical Solo-Traveler Safety & Scam-Prevention Plan | Builds calm, confident solo-travel habits for lodging checks, night transit, check-ins, and common tourist scams without paranoia. |
| `faber-layover` | 4–12 Hour Airport Layover Rest or Mini-City Planner | Decides honestly whether you have enough safe buffer to leave the airport or how to recharge comfortably airside. |
| `faber-jetlag` | Light-Exposure, Meal & Sleep-Shift Jet-Lag Schedule | Builds a simple 3-day pre-flight and arrival light/meal/caffeine plan matched to eastward vs westward time-zone jumps. |
| `faber-trip-backup` | Offline Travel Documents & Emergency Backup Kit | Creates a compact offline phone + paper backup kit so a lost phone, dead battery, or missing wallet doesn't derail your trip. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-travel` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Travel task do you need?
1. `faber-itinerary` — Neighborhood-Clustered Day-by-Day Trip Itinerary
2. `faber-visa-prep` — Tourist Visa Document Checklist & Timeline Builder
3. `faber-pack-list` — Weather, Activity & Airline-Weight Packing List
4. `faber-flight-cmp` — True All-In Flight Cost & Layover Comparator
5. `faber-travel-budget` — Realistic Daily Travel Budget & Emergency-Buffer Planner
6. `faber-transit-nav` — Local Metro, Airport Train & Offline-Map Setup Guide
7. `faber-solo-safety` — Practical Solo-Traveler Safety & Scam-Prevention Plan
8. `faber-layover` — 4–12 Hour Airport Layover Rest or Mini-City Planner
9. `faber-jetlag` — Light-Exposure, Meal & Sleep-Shift Jet-Lag Schedule
10. `faber-trip-backup` — Offline Travel Documents & Emergency Backup Kit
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
- `/faber-travel` — *"Help me choose the right Faber Travel skill. Ask me quick interactive questions first."*
- `/faber-itinerary` — *"Run neighborhood-clustered day-by-day trip itinerary with real verified baselines."*
- `/faber-trip-backup` — *"Walk me through offline travel documents & emergency backup kit step by step."*
