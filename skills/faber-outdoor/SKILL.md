---
name: faber-outdoor
description: Entry point and router for Faber Outdoor (10 specialist skills) — Hiking, camping & trail safety: hike plans, camp packing, Ten Essentials, offline trail navigation, water treatment, Leave No Trace, camp cooking, weather turnarounds, pack-weight trims, and solo trail safety.
---

# Faber Outdoor Router (`faber-outdoor`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** The Ten Essentials, Leave No Trace 7 Principles, CDC backcountry water treatment basics, strict turnaround-time & weather safety.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Hiking, camping & trail safety: hike plans, camp packing, Ten Essentials, offline trail navigation, water treatment, Leave No Trace, camp cooking, weather turnarounds, pack-weight trims, and solo trail safety.

- **Built for:** day hikers, weekend campers, and beginner backpackers planning safe trails, gear lists, water treatment, and weather turnarounds.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-hike-plan` | Realistic Day-Hike Route, Elevation & Turnaround Plan | Estimates true hiking time (Naismith's Rule), water/calorie needs, sunset buffer, and hard turnaround time. |
| `faber-camp-pack` | Car-Camping vs Backpacking Zero-Forget Packing List | Builds a tight shelter, sleep-system, kitchen, and clothing checklist matched to overnight low temperatures. |
| `faber-ten-essen` | The Ten Essentials Tailored to Your Trail | Adapts the classic Mountaineers Ten Essentials (navigation, headlamp, sun, first aid, knife, fire, shelter, extra food/water/clothes) to your exact trip. |
| `faber-trail-nav` | Offline Trail Maps, GPX & Basic Compass Navigation | Sets up offline topo maps (AllTrails/Gaia/Organic Maps), power management, and quick junction checks so you never take a wrong fork. |
| `faber-water-treat` | Safe Backcountry Water Sizing & Treatment Guide | Calculates realistic liters-per-hour water carry and explains boiling, hollow-fiber filters, and chemical treatment per CDC standards. |
| `faber-leave-no-trace` | Practical Leave No Trace (LNT) Trail & Camp Ethics | Applies all 7 LNT principles concretely (pack out ALL trash incl. fruit peels, proper cathole distance, campfires, wildlife distance). |
| `faber-camp-cook` | Simple, High-Calorie Camp & Trail Meal Planner | Plans lightweight, low-dishwashing camp meals with exact fuel estimates and wildlife-safe food storage. |
| `faber-weather-turn` | Mountain Weather Shifts, Lightning & Turnaround Protocol | Gives clear objective go/turn-back rules for incoming thunderheads, ridge lightning, sudden fog, flash floods, and hypothermia. |
| `faber-gear-weight` | Practical Backpack Weight-Shaving Audit (Zero Ultralight Snobbery) | Trims 3–5 kg off a heavy pack fast by auditing the Big 3 (pack, shelter, sleep) and eliminating 'just-in-case' duplicates. |
| `faber-solo-trail` | Calm, Responsible Solo-Hiking Safety Checklist | Sets up check-in protocols, realistic trail selection, wildlife awareness, and emergency comms for confident solo day hikes. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-outdoor` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Outdoor task do you need?
1. `faber-hike-plan` — Realistic Day-Hike Route, Elevation & Turnaround Plan
2. `faber-camp-pack` — Car-Camping vs Backpacking Zero-Forget Packing List
3. `faber-ten-essen` — The Ten Essentials Tailored to Your Trail
4. `faber-trail-nav` — Offline Trail Maps, GPX & Basic Compass Navigation
5. `faber-water-treat` — Safe Backcountry Water Sizing & Treatment Guide
6. `faber-leave-no-trace` — Practical Leave No Trace (LNT) Trail & Camp Ethics
7. `faber-camp-cook` — Simple, High-Calorie Camp & Trail Meal Planner
8. `faber-weather-turn` — Mountain Weather Shifts, Lightning & Turnaround Protocol
9. `faber-gear-weight` — Practical Backpack Weight-Shaving Audit (Zero Ultralight Snobbery)
10. `faber-solo-trail` — Calm, Responsible Solo-Hiking Safety Checklist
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
- `/faber-outdoor` — *"Help me choose the right Faber Outdoor skill. Ask me quick interactive questions first."*
- `/faber-hike-plan` — *"Run realistic day-hike route, elevation & turnaround plan with real verified baselines."*
- `/faber-solo-trail` — *"Walk me through calm, responsible solo-hiking safety checklist step by step."*
