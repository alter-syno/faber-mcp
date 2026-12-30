---
name: faber-diy-wood
description: Entry point and router for Faber DIY Wood (10 specialist skills) — Woodworking & home carpentry: optimized cut lists, joinery selection, lumber/plywood species, finishes, saw safety, simple jigs, shelf sag math, sanding grits, glue-ups, and small-shop layouts.
---

# Faber DIY Wood Router (`faber-diy-wood`)

> **Category:** Home & DIY · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Strict power-tool safety (riving knife, push blocks, dust/eye/ear PPE), real lumber nominal-vs-actual math, wood-movement physics.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Woodworking & home carpentry: optimized cut lists, joinery selection, lumber/plywood species, finishes, saw safety, simple jigs, shelf sag math, sanding grits, glue-ups, and small-shop layouts.

- **Built for:** beginner and weekend woodworkers building sturdy shelves, desks, boxes, and home furniture safely in small shops or garages.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-cut-list` | Optimized Plywood & Lumber Cut List + Kerf Planner | Generates exact part dimensions, sheet-goods cut diagrams (`4×8 ft` / `1220×2440 mm`), grain direction, and `3 mm` saw-kerf allowance. |
| `faber-joinery-pick` | Practical Joinery Selector by Tools & Load Strength | Matches butt+screws, pocket holes, dowels, dadoes, half-laps, and mortise-and-tenon to your actual tools and structural stress. |
| `faber-wood-species` | Plywood, MDF, Pine & Hardwood Buying Guide | Explains Baltic birch vs construction plywood, MDF moisture traps, pine knots, and budget-friendly local hardwoods without lumberyard intimidation. |
| `faber-finish-coat` | Foolproof Wood Finish Selector (Oil, Poly, Wax & Paint) | Matches wipe-on polyurethane, hardwax oil, shellac, water-based poly, and exterior spar urethane to durability, dry time, and zero brush marks. |
| `faber-saw-safety` | Essential Power-Saw, Router & Dust-Safety Checklist | Covers kickback prevention, riving knives, push blocks, climb-cut router traps, and N95/P100 lung protection in plain language. |
| `faber-jig-plan` | 3 High-Accuracy Beginner Shop Jigs (Track Guide, Crosscut Sled, Stop Block) | Builds dead-straight cuts from basic saws using a $10 plywood circular-saw track guide, crosscut sled, or repeatable stop block. |
| `faber-shelf-load` | Bookshelf & Floating-Shelf Sag & Load-Capacity Calculator | Uses real beam-deflection principles (Sagulator benchmarks) to pick shelf thickness, span limits, edge banding, and wall-stud anchors. |
| `faber-sand-grit` | Fast, Swirl-Free Sanding Grit Progression Guide | Eliminates pigtail swirls and wasted hours by following exact grit sequences (`80 → 120 → 150 → 180/220`) and pencil-line inspection. |
| `faber-glue-clamp` | Stress-Free Wood Glue-Up, Dry-Fit & Square Check | Prevents panicked glue-drying disasters with mandatory dry-fits, diagonal square checks, cauls, and clean squeeze-out removal. |
| `faber-shop-layout` | Small Garage, Balcony or Spare-Room Workshop Layout | Organizes mobile tool bases, infeed/outfeed clearance, power circuits, lighting, and dust collection safely in tight spaces. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-diy-wood` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber DIY Wood task do you need?
1. `faber-cut-list` — Optimized Plywood & Lumber Cut List + Kerf Planner
2. `faber-joinery-pick` — Practical Joinery Selector by Tools & Load Strength
3. `faber-wood-species` — Plywood, MDF, Pine & Hardwood Buying Guide
4. `faber-finish-coat` — Foolproof Wood Finish Selector (Oil, Poly, Wax & Paint)
5. `faber-saw-safety` — Essential Power-Saw, Router & Dust-Safety Checklist
6. `faber-jig-plan` — 3 High-Accuracy Beginner Shop Jigs (Track Guide, Crosscut Sled, Stop Block)
7. `faber-shelf-load` — Bookshelf & Floating-Shelf Sag & Load-Capacity Calculator
8. `faber-sand-grit` — Fast, Swirl-Free Sanding Grit Progression Guide
9. `faber-glue-clamp` — Stress-Free Wood Glue-Up, Dry-Fit & Square Check
10. `faber-shop-layout` — Small Garage, Balcony or Spare-Room Workshop Layout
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
- `/faber-diy-wood` — *"Help me choose the right Faber DIY Wood skill. Ask me quick interactive questions first."*
- `/faber-cut-list` — *"Run optimized plywood & lumber cut list + kerf planner with real verified baselines."*
- `/faber-shop-layout` — *"Walk me through small garage, balcony or spare-room workshop layout step by step."*
