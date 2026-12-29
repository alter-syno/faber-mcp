# Faber Elder (`faber-elder`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Practical family caregiving (non-medical): large-print med trackers, fall-safe home audits, doctor-visit prep, caregiver handoff sheets, simple tech guides, senior scam shields, mobility checks, care budgets, ICE cards, and respite planning.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-elder`](./skills/faber-elder/SKILL.md) | Faber Elder Router | Entry point that routes to the matching specialist skill |
| [`faber-med-schedule`](./skills/faber-med-schedule/SKILL.md) | Large-Print Daily Medication & Refill Tracker (Non-Prescribing) | Organizes doctor-prescribed medications into a clear, large-print Morning/Noon/Evening/Bedtime chart and refill calendar without altering doses. |
| [`faber-senior-home`](./skills/faber-senior-home/SKILL.md) | Room-by-Room Senior Fall-Prevention & Home Safety Audit | Audits bathrooms, stairs, rugs, lighting, and beds for common fall hazards with practical low-cost fixes. |
| [`faber-doctor-visit`](./skills/faber-doctor-visit/SKILL.md) | Caregiver Doctor-Visit Prep & Questions Sheet | Compresses symptoms, vitals logs, current meds, and top 3 questions into a 1-page sheet doctors can scan in 60 seconds. |
| [`faber-care-handoff`](./skills/faber-care-handoff/SKILL.md) | One-Page Rotating Family Caregiver Handoff Sheet | Creates a clear daily routine, meal/hydration note, comfort preferences, and emergency contacts sheet for siblings or hired helpers. |
| [`faber-tech-simple`](./skills/faber-tech-simple/SKILL.md) | Large-Print Phone, Wi-Fi & Video-Call Cheat Sheet for Seniors | Writes patient, step-by-step, jargon-free guides (with exact button names) so seniors can call family and use their phone confidently. |
| [`faber-senior-scam`](./skills/faber-senior-scam/SKILL.md) | Family Anti-Scam Shield & Safe-Call Rules for Seniors | Sets up simple, respectful, zero-shame family rules to block bank-impersonation, OTP, parcel, and relative-in-trouble scams. |
| [`faber-mobility-aid`](./skills/faber-mobility-aid/SKILL.md) | Cane, Walker, Wheelchair & Transport Comfort Checklist | Helps families check fit, safety, and travel logistics for mobility aids (noting PT/doctor fitting for medical selection). |
| [`faber-care-budget`](./skills/faber-care-budget/SKILL.md) | Monthly Elder-Care Cost & Support Planner | Maps recurring medications, supplies, checkups, transport, and caregiver support into a transparent family budget. |
| [`faber-emergency-card`](./skills/faber-emergency-card/SKILL.md) | Printable Wallet & Fridge Medical Emergency Card | Formats a crisp, scannable emergency card (name, blood type, allergies, conditions, meds, doctor, ICE contacts) for wallet and fridge. |
| [`faber-caregiver-rest`](./skills/faber-caregiver-rest/SKILL.md) | Caregiver Burnout Prevention & Family Task-Sharing Plan | Splits caregiving duties fairly across relatives/helpers and schedules protected respite breaks so the primary caregiver stays healthy. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-elder`)
- **Local Installer:** Select `faber-elder` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
