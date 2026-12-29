---
name: faber-spaces
description: Entry point and router for Faber Spaces (10 specialist skills) — Small-space & workspace engineering: desk ergonomics, micro-apartment zoning, room acoustics, lighting layers, airflow physics, cable routing, vertical storage, small kitchens, balconies, and creator studio layouts.
---

# Faber Spaces Router (`faber-spaces`)

> **Category:** Home & DIY · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** OSHA/ANSI desk ergonomics, inverse-square lighting layers, acoustic reflection/absorption basics, kitchen work-triangle clearances, wall-anchor load safety.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Small-space & workspace engineering: desk ergonomics, micro-apartment zoning, room acoustics, lighting layers, airflow physics, cable routing, vertical storage, small kitchens, balconies, and creator studio layouts.

- **Built for:** remote workers, condo/studio dwellers, gamers, and creators optimizing small rooms, desk ergonomics, lighting, airflow, and acoustics.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-desk-ergo` | Monitor, Chair, Wrist & Lighting Desk Ergonomics Audit | Tunes desk height, monitor distance, chair/footrest posture, and task lighting using real measurements to stop neck and wrist strain. |
| `faber-small-space` | Studio & Micro-Apartment Multi-Purpose Zoning Plan | Divides tight studios (18–35 m²) into clear sleep, work, dining, and storage zones with proper walkway clearances. |
| `faber-acoustic-room` | Budget Bedroom & Home-Office Echo & Noise Fixer | Cuts harsh room reverb for calls/mics and softens street/hallway noise using real acoustic physics instead of gimmick thin foam. |
| `faber-daylight-plan` | 3-Layer Room Lighting & Glare-Free Screen Planner | Balances natural daylight, warm ambient light, and focused task lighting so rooms feel calm and screens stay glare-free. |
| `faber-vent-airflow` | Cross-Ventilation, Fan Placement & Hot-Room Cooling Physics | Uses real fluid-dynamics tricks (Bernoulli fan placement, exhaust vs intake, night flushing) to drop room heat without cranking AC. |
| `faber-cable-clean` | Under-Desk Power, Surge & Zero-Tangle Cable Blueprint | Plans a clean, fire-safe, easy-to-swap cable layout for monitors, PCs, routers, and chargers with proper power-load safety. |
| `faber-storage-wall` | Vertical Shelving, Wall-Anchor Safety & Tight-Closet Plan | Maximizes vertical storage safely by matching wall type (concrete, drywall, stud) to exact anchor ratings. |
| `faber-kitchen-tri` | Small-Kitchen Workflow Zones & Counter Clearance Plan | Optimizes tight condo/apartment kitchens around prep space, sink/stove/fridge flow, and appliance triage. |
| `faber-balcony-zone` | Weather-Safe Condo Balcony Layout & Windproof Guide | Turns narrow condo balconies into functional seating, laundry, or herb spaces while respecting wind, rain, drainage, and condo rules. |
| `faber-studio-floor` | Creator & Remote-Work Room Layout (Camera, Light & Depth) | Arranges desk, camera angle, background depth, and key light in a normal bedroom/office so video calls and recordings look cinematic. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-spaces` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Spaces task do you need?
1. `faber-desk-ergo` — Monitor, Chair, Wrist & Lighting Desk Ergonomics Audit
2. `faber-small-space` — Studio & Micro-Apartment Multi-Purpose Zoning Plan
3. `faber-acoustic-room` — Budget Bedroom & Home-Office Echo & Noise Fixer
4. `faber-daylight-plan` — 3-Layer Room Lighting & Glare-Free Screen Planner
5. `faber-vent-airflow` — Cross-Ventilation, Fan Placement & Hot-Room Cooling Physics
6. `faber-cable-clean` — Under-Desk Power, Surge & Zero-Tangle Cable Blueprint
7. `faber-storage-wall` — Vertical Shelving, Wall-Anchor Safety & Tight-Closet Plan
8. `faber-kitchen-tri` — Small-Kitchen Workflow Zones & Counter Clearance Plan
9. `faber-balcony-zone` — Weather-Safe Condo Balcony Layout & Windproof Guide
10. `faber-studio-floor` — Creator & Remote-Work Room Layout (Camera, Light & Depth)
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
- `/faber-spaces` — *"Help me choose the right Faber Spaces skill. Ask me quick interactive questions first."*
- `/faber-desk-ergo` — *"Run monitor, chair, wrist & lighting desk ergonomics audit with real verified baselines."*
- `/faber-studio-floor` — *"Walk me through creator & remote-work room layout (camera, light & depth) step by step."*
