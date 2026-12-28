---
name: faber-volunteer-plan
description: Builds practical volunteer role descriptions, staggered shift rosters, check-in sheets, and 5-minute day-of safety briefings. Part of Faber Nonprofit (Community).
---

# Volunteer Roles, Rosters & Briefings (`faber-volunteer-plan`)

> **Suite:** Faber Nonprofit · **Category:** Community · **Standards:** Nonprofit transparency norms (restricted vs unrestricted funds), SMART objectives, logic-model alignment, privacy-respecting beneficiary data.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Builds practical volunteer role descriptions, staggered shift rosters, check-in sheets, and 5-minute day-of safety briefings.

- **Target audience:** Community leaders, NGOs, student orgs, barangay/civic teams, PTAs, and volunteer coordinators.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Volunteer Roles, Rosters & Briefings:
1. Event/program date & hours: ____
2. Volunteer headcount available: ____
3. Key zones/stations: ____
4. Accessibility / age / skill constraints: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Event/program date & hours | Required before finalizing | Ask once if missing |
| 2 | Volunteer headcount available | Required before finalizing | Ask once if missing |
| 3 | Key zones/stations | Required before finalizing | Ask once if missing |
| 4 | Accessibility / age / skill constraints | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Shift Cap** | 3–4 h active shift max before rotation/rest break | Verify locally when critical |
| **Buffer Rule** | Add +15–20% backup floaters for no-shows/emergencies | Verify locally when critical |
| **Role Card** | Title · Zone · Reports To · 3–5 tasks · Escalation rule | Verify locally when critical |
| **Briefing Time** | 5–10 min pre-event huddle covering exits, radio/chat & first aid | Verify locally when critical |
| **Recognition** | Immediate thank-you + volunteer hours cert within 1 week | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Leaving volunteers standing around with vague duties ('just help out everywhere').
2. **Avoid:** No designated shift lead per zone — everyone calls the event director for tiny questions.
3. **Avoid:** Forgetting drinking water, shade, meal breaks, and emergency contact cards.
4. **Avoid:** No backup plan when 20% of confirmed volunteers drop out morning-of.

## 7. Pre-Answer Action Checklist

- [ ] Map every station/time slot and assign clear headcount + 1 named zone lead.
- [ ] Write crisp 1-paragraph role cards sent 2–3 days ahead.
- [ ] Build overlapping 10-min shift handoffs so stations never go empty.
- [ ] Confirm water, snacks, shade, lanyards/vests, and emergency contact sheet.
- [ ] Send thank-you recap + certificates promptly after event.

## 8. Compact Output Template

```markdown
### Volunteer Roles, Rosters & Briefings — Summary
- **Goal / Context:** <1 concise line>
- **Urgent Flags / Limits:** <None OR exact red flag>

### Key Numbers / Recommendations
| Item | Value / Action | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, legal, medical, structural, or licensed-trade risk:** Tell the user plainly when a licensed electrician, mechanic, vet, engineer, lawyer, doctor, or official agency must inspect or sign off.
- **Related suite router:** Return to `faber-nonprofit` when the user's request shifts to another task inside Faber Nonprofit.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-volunteer-plan` — *"Help me with volunteer roles, rosters & briefings. Ask me the quick questions first."*
- `/faber-volunteer-plan` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-volunteer-plan` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
