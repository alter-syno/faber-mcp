---
name: faber-swim-tri
description: Entry point and router for Faber Swim & Tri (10 specialist skills) — Swimming & triathlon prep (non-medical): freestyle form, bilateral breathing, swim drills, open-water safety, sprint triathlon plans, T1/T2 transitions, brick workouts, race fueling, gear, and pool etiquette.
---

# Faber Swim & Tri Router (`faber-swim-tri`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Drag-reduction hydrodynamics first, strict open-water buddy/buoy safety, realistic sprint/Olympic ramp-ups, non-medical coaching boundary.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Swimming & triathlon prep (non-medical): freestyle form, bilateral breathing, swim drills, open-water safety, sprint triathlon plans, T1/T2 transitions, brick workouts, race fueling, gear, and pool etiquette.

- **Built for:** adult-onset swimmers, lap swimmers, and first-time sprint/Olympic triathletes improving freestyle efficiency and safe open-water prep (non-medical).
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-free-form` | Efficient Freestyle Form & Drag-Reduction Checklist | Fixes sinking legs, gasping after 50m, and windmill arms by focusing on head position, body rotation, and high-elbow catch. |
| `faber-breath-bilat` | Calm Freestyle & Bilateral Breathing Progression | Teaches rhythmic underwater exhalation, 1-goggle-in-water head turn, and comfortable every-2 / every-3 breathing without panic. |
| `faber-swim-drills` | Targeted 30–45 Minute Lap-Swim Drill & Set Builder | Replaces mindless nonstop 1,000m thrashing with structured warm-up, 2 purposeful drills (catch-up, fingertip drag, side-kick), and crisp main sets. |
| `faber-open-water` | Safe Open-Water Swimming, Sighting & Cold-Water Acclimation | Prepares pool swimmers for lakes/oceans with sighting technique, tow-float buoys, rip-current awareness, and zero-panic starts. |
| `faber-tri-sprint` | Realistic 12-Week First Sprint Triathlon Training Plan | Balances 2 swims, 2 bikes, and 2 runs/week (4–6 hrs total) so busy beginners cross the Sprint finish line smiling and uninjured. |
| `faber-t1-t2-trans` | Fast, Calm T1 & T2 Triathlon Transition Setup | Cuts 2–4 minutes of fumbling in transition with an organized towel layout, helmet-first rule, and elastic run laces. |
| `faber-brick-sess` | Smart Bike-to-Run Brick Workout Builder | Teaches your legs and pacing to switch smoothly from cycling cadence to running stride without overtraining. |
| `faber-tri-fuel` | Simple Race-Day Hydration & Carb Fueling Plan (Non-Medical) | Matches water, electrolytes, and easy-to-digest carbs to race duration (`<75 min` Sprint vs `2–3 hr` Olympic) tested in training. |
| `faber-goggle-gear` | Zero-Fog Goggles, Swimsuit & Beginner Tri Gear Guide | Picks leak-free goggles, chlorine-proof PBT suits, and affordable tri essentials without wasting money on aero gimmicks. |
| `faber-pool-etiq` | Confident Lap-Pool Lane Etiquette & Sharing Guide | Eliminates first-time lap-pool anxiety with clear lane-speed selection, circle-swimming vs splitting, and passing rules. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-swim-tri` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Swim & Tri task do you need?
1. `faber-free-form` — Efficient Freestyle Form & Drag-Reduction Checklist
2. `faber-breath-bilat` — Calm Freestyle & Bilateral Breathing Progression
3. `faber-swim-drills` — Targeted 30–45 Minute Lap-Swim Drill & Set Builder
4. `faber-open-water` — Safe Open-Water Swimming, Sighting & Cold-Water Acclimation
5. `faber-tri-sprint` — Realistic 12-Week First Sprint Triathlon Training Plan
6. `faber-t1-t2-trans` — Fast, Calm T1 & T2 Triathlon Transition Setup
7. `faber-brick-sess` — Smart Bike-to-Run Brick Workout Builder
8. `faber-tri-fuel` — Simple Race-Day Hydration & Carb Fueling Plan (Non-Medical)
9. `faber-goggle-gear` — Zero-Fog Goggles, Swimsuit & Beginner Tri Gear Guide
10. `faber-pool-etiq` — Confident Lap-Pool Lane Etiquette & Sharing Guide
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
- `/faber-swim-tri` — *"Help me choose the right Faber Swim & Tri skill. Ask me quick interactive questions first."*
- `/faber-free-form` — *"Run efficient freestyle form & drag-reduction checklist with real verified baselines."*
- `/faber-pool-etiq` — *"Walk me through confident lap-pool lane etiquette & sharing guide step by step."*
