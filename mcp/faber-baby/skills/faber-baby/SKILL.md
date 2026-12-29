---
name: faber-baby
description: Entry point and router for Faber Baby (10 specialist skills) — First-year baby organization (non-medical): hospital bags, safe nursery prep, no-bloat registries, feed/diaper logs, diaper bags, starting-solids logs, stroller comparisons, newborn budgets, postpartum help, and milestone notebooks.
---

# Faber Baby Router (`faber-baby`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** AAP Safe Sleep ABCs (Alone, on Back, in bare Crib), non-medical organization only (always defer feeding/medical decisions to OB-GYN/pediatrician).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
First-year baby organization (non-medical): hospital bags, safe nursery prep, no-bloat registries, feed/diaper logs, diaper bags, starting-solids logs, stroller comparisons, newborn budgets, postpartum help, and milestone notebooks.

- **Built for:** expecting parents and first-year families organizing bags, nurseries, budgets, logs, and visitor help cleanly (non-medical).
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-hospital-bag` | Checked Hospital Delivery Bag (Mom, Baby & Partner) | Organizes 3 compact, clearly labeled bags packed at 35–36 weeks so nobody panics when labor starts. |
| `faber-nursery-prep` | Safe-Sleep Nursery & Changing-Station Setup | Sets up a calm, practical sleep and diaper-changing zone following AAP Safe Sleep basics and 3 AM ergonomics. |
| `faber-baby-registry` | Zero-Gimmick Baby Registry (Essentials vs Skip) | Separates true Day-1 essentials from expensive gadgets most parents barely touch, sorted by budget tier. |
| `faber-feeding-log` | Simple Feed, Diaper & Sleep Tracker for Tired Parents | Provides a dead-simple 1-page printable or digital log for the first weeks and pediatrician checkups (non-medical). |
| `faber-diaper-bag` | Grab-and-Go Diaper Bag & Car Backup Kit | Packs a lightweight, organized outing bag + trunk backup stash so blowouts and delays stay calm. |
| `faber-first-foods` | Starting-Solids Prep & Allergen-Tracking Log (Non-Medical) | Helps organize readiness checklists, single-ingredient allergen logs, and kitchen setup — always confirming timing/allergies with the pediatrician. |
| `faber-stroller-pick` | Car Seat, Stroller & Carrier Practical Comparator | Compares 2–4 strollers/car seats on real-world trunk fit, one-hand fold, weight up stairs, and safety certifications. |
| `faber-newborn-budget` | Honest First-Year Baby Monthly & One-Time Cost Planner | Maps one-time gear vs recurring monthly diapers, feeding, checkups/vaccines, and childcare realistically. |
| `faber-postpartum-help` | Postpartum Visitor Boundaries & Helper Chore Menu | Sets kind, clear visitor rules and gives visiting family/friends a concrete list of actually helpful chores. |
| `faber-milestone-log` | Monthly Baby Memory & Pediatrician Questions Notebook | Tracks sweet monthly memories alongside practical growth/vaccine/question notes for every checkup. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-baby` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Baby task do you need?
1. `faber-hospital-bag` — Checked Hospital Delivery Bag (Mom, Baby & Partner)
2. `faber-nursery-prep` — Safe-Sleep Nursery & Changing-Station Setup
3. `faber-baby-registry` — Zero-Gimmick Baby Registry (Essentials vs Skip)
4. `faber-feeding-log` — Simple Feed, Diaper & Sleep Tracker for Tired Parents
5. `faber-diaper-bag` — Grab-and-Go Diaper Bag & Car Backup Kit
6. `faber-first-foods` — Starting-Solids Prep & Allergen-Tracking Log (Non-Medical)
7. `faber-stroller-pick` — Car Seat, Stroller & Carrier Practical Comparator
8. `faber-newborn-budget` — Honest First-Year Baby Monthly & One-Time Cost Planner
9. `faber-postpartum-help` — Postpartum Visitor Boundaries & Helper Chore Menu
10. `faber-milestone-log` — Monthly Baby Memory & Pediatrician Questions Notebook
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
- `/faber-baby` — *"Help me choose the right Faber Baby skill. Ask me quick interactive questions first."*
- `/faber-hospital-bag` — *"Run checked hospital delivery bag (mom, baby & partner) with real verified baselines."*
- `/faber-milestone-log` — *"Walk me through monthly baby memory & pediatrician questions notebook step by step."*
