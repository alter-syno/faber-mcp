---
name: faber-elder
description: Entry point and router for Faber Elder (10 specialist skills) — Practical family caregiving (non-medical): large-print med trackers, fall-safe home audits, doctor-visit prep, caregiver handoff sheets, simple tech guides, senior scam shields, mobility checks, care budgets, ICE cards, and respite planning.
---

# Faber Elder Router (`faber-elder`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Non-prescribing caregiver organization; CDC STEADI fall-prevention principles, large-print readability (≥16pt), immediate medical/emergency escalation boundaries.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Practical family caregiving (non-medical): large-print med trackers, fall-safe home audits, doctor-visit prep, caregiver handoff sheets, simple tech guides, senior scam shields, mobility checks, care budgets, ICE cards, and respite planning.

- **Built for:** family caregivers, adult children, and helpers supporting aging parents or seniors safely and patiently (non-medical).
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-med-schedule` | Large-Print Daily Medication & Refill Tracker (Non-Prescribing) | Organizes doctor-prescribed medications into a clear, large-print Morning/Noon/Evening/Bedtime chart and refill calendar without altering doses. |
| `faber-senior-home` | Room-by-Room Senior Fall-Prevention & Home Safety Audit | Audits bathrooms, stairs, rugs, lighting, and beds for common fall hazards with practical low-cost fixes. |
| `faber-doctor-visit` | Caregiver Doctor-Visit Prep & Questions Sheet | Compresses symptoms, vitals logs, current meds, and top 3 questions into a 1-page sheet doctors can scan in 60 seconds. |
| `faber-care-handoff` | One-Page Rotating Family Caregiver Handoff Sheet | Creates a clear daily routine, meal/hydration note, comfort preferences, and emergency contacts sheet for siblings or hired helpers. |
| `faber-tech-simple` | Large-Print Phone, Wi-Fi & Video-Call Cheat Sheet for Seniors | Writes patient, step-by-step, jargon-free guides (with exact button names) so seniors can call family and use their phone confidently. |
| `faber-senior-scam` | Family Anti-Scam Shield & Safe-Call Rules for Seniors | Sets up simple, respectful, zero-shame family rules to block bank-impersonation, OTP, parcel, and relative-in-trouble scams. |
| `faber-mobility-aid` | Cane, Walker, Wheelchair & Transport Comfort Checklist | Helps families check fit, safety, and travel logistics for mobility aids (noting PT/doctor fitting for medical selection). |
| `faber-care-budget` | Monthly Elder-Care Cost & Support Planner | Maps recurring medications, supplies, checkups, transport, and caregiver support into a transparent family budget. |
| `faber-emergency-card` | Printable Wallet & Fridge Medical Emergency Card | Formats a crisp, scannable emergency card (name, blood type, allergies, conditions, meds, doctor, ICE contacts) for wallet and fridge. |
| `faber-caregiver-rest` | Caregiver Burnout Prevention & Family Task-Sharing Plan | Splits caregiving duties fairly across relatives/helpers and schedules protected respite breaks so the primary caregiver stays healthy. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-elder` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Elder task do you need?
1. `faber-med-schedule` — Large-Print Daily Medication & Refill Tracker (Non-Prescribing)
2. `faber-senior-home` — Room-by-Room Senior Fall-Prevention & Home Safety Audit
3. `faber-doctor-visit` — Caregiver Doctor-Visit Prep & Questions Sheet
4. `faber-care-handoff` — One-Page Rotating Family Caregiver Handoff Sheet
5. `faber-tech-simple` — Large-Print Phone, Wi-Fi & Video-Call Cheat Sheet for Seniors
6. `faber-senior-scam` — Family Anti-Scam Shield & Safe-Call Rules for Seniors
7. `faber-mobility-aid` — Cane, Walker, Wheelchair & Transport Comfort Checklist
8. `faber-care-budget` — Monthly Elder-Care Cost & Support Planner
9. `faber-emergency-card` — Printable Wallet & Fridge Medical Emergency Card
10. `faber-caregiver-rest` — Caregiver Burnout Prevention & Family Task-Sharing Plan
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
- `/faber-elder` — *"Help me choose the right Faber Elder skill. Ask me quick interactive questions first."*
- `/faber-med-schedule` — *"Run large-print daily medication & refill tracker (non-prescribing) with real verified baselines."*
- `/faber-caregiver-rest` — *"Walk me through caregiver burnout prevention & family task-sharing plan step by step."*
