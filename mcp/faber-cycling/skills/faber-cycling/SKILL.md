---
name: faber-cycling
description: Entry point and router for Faber Cycling (10 specialist skills) — Bicycle commuting & maintenance: ergonomic bike fit, chain cleaning/lube, roadside flat fixes, brake tuning, derailleur indexing, bike buying, touring packs, night lights, wet rides, and wheel checks.
---

# Faber Cycling Router (`faber-cycling`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact torque/safety checks (quick-release/thru-axle, brake pads, tire PSI), Park Tool mechanical fundamentals, non-medical knee-pain fit cues.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Bicycle commuting & maintenance: ergonomic bike fit, chain cleaning/lube, roadside flat fixes, brake tuning, derailleur indexing, bike buying, touring packs, night lights, wet rides, and wheel checks.

- **Built for:** bike commuters, weekend riders, and beginner tourers dialing comfortable fit, quick roadside repairs, and smooth drivetrains.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-bike-fit` | Comfortable DIY Bike Fit & Saddle-Height Check | Adjusts saddle height, fore/aft, handlebar reach, and tire pressure to stop knee pain, numb hands, and sore necks. |
| `faber-chain-lube` | 5-Minute Drivetrain Clean, Lube & Chain-Wear Check | Keeps chains quiet, shifts crisp, and prevents $150 cassette wear by replacing stretched chains on time (`0.5%` / `0.75%`). |
| `faber-flat-fix` | Calm 5-Minute Roadside Flat-Tire Repair Guide | Walks through wheel removal, finding the hidden thorn inside the tire, tube swap without pinch-flats, and proper reinflation. |
| `faber-brake-tune` | Rim & Disc Brake Rub, Squeal & Stopping-Power Tune | Fixes rubbing disc rotors, howling wet brakes, mushy levers, and worn pads safely with clear bike-shop escalation limits. |
| `faber-gear-index` | Crisp Rear Derailleur Indexing & Limit-Screw Tune | Stops chattering chains and missed shifts using barrel-adjuster quarter-turns and safe H/L limit-screw checks. |
| `faber-bike-buy` | Smart First Commuter, Road, Gravel or Folding Bike Buyer's Guide | Matches bike geometry, frame size, gearing, and component tiers to real roads and budget while avoiding heavy 'bike-shaped objects'. |
| `faber-tour-pack` | Balanced Bike-Touring & Bikepacking Packing List | Packs repair kit, rain layers, nutrition, and weight-balanced panniers/bags for multi-day rides without overloading the rear wheel. |
| `faber-night-lights` | High-Visibility Night & Dawn Cycling Lighting Setup | Chooses beam patterns (StVZO cutoff vs blinding strobe), lumen targets, backup lights, and reflective placement for safe urban/rural night rides. |
| `faber-rain-ride` | Wet-Weather & Rain Bike Commuting Survival Guide | Keeps feet/laptop dry, adjusts braking distance and tire PSI for slick roads, and prevents overnight drivetrain rust. |
| `faber-wheel-true` | Spoke-Tension, Tire-PSI & Pre-Ride ABC Safety Check | Runs the 60-second ABC pre-ride check, calculates optimal tire PSI by rider weight/width, and spots loose spokes before wheels taco. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-cycling` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Cycling task do you need?
1. `faber-bike-fit` — Comfortable DIY Bike Fit & Saddle-Height Check
2. `faber-chain-lube` — 5-Minute Drivetrain Clean, Lube & Chain-Wear Check
3. `faber-flat-fix` — Calm 5-Minute Roadside Flat-Tire Repair Guide
4. `faber-brake-tune` — Rim & Disc Brake Rub, Squeal & Stopping-Power Tune
5. `faber-gear-index` — Crisp Rear Derailleur Indexing & Limit-Screw Tune
6. `faber-bike-buy` — Smart First Commuter, Road, Gravel or Folding Bike Buyer's Guide
7. `faber-tour-pack` — Balanced Bike-Touring & Bikepacking Packing List
8. `faber-night-lights` — High-Visibility Night & Dawn Cycling Lighting Setup
9. `faber-rain-ride` — Wet-Weather & Rain Bike Commuting Survival Guide
10. `faber-wheel-true` — Spoke-Tension, Tire-PSI & Pre-Ride ABC Safety Check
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
- `/faber-cycling` — *"Help me choose the right Faber Cycling skill. Ask me quick interactive questions first."*
- `/faber-bike-fit` — *"Run comfortable diy bike fit & saddle-height check with real verified baselines."*
- `/faber-wheel-true` — *"Walk me through spoke-tension, tire-psi & pre-ride abc safety check step by step."*
