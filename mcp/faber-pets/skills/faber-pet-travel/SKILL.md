---
name: faber-pet-travel
description: Plans safe car or airline pet travel covering crash-tested carriers, health certificates, ID/microchip, hydration, and stress prep. Part of Faber Pets (Pets).
---

# Pet Road & Flight Travel Checklist (`faber-pet-travel`)

> **Suite:** Faber Pets · **Category:** Pets · **Standards:** WSAVA nutrition guidance, AAFCO completeness checks, ASPCA common toxin alerts, nitrogen-cycle aquarium baselines.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans safe car or airline pet travel covering crash-tested carriers, health certificates, ID/microchip, hydration, and stress prep.

- **Target audience:** Dog, cat, and aquarium owners wanting structured, safety-first guidance (always non-diagnostic, vet-first for emergencies).
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Pet Road & Flight Travel Checklist:
1. Species, breed (note brachycephalic!), weight: ____
2. Transport mode (car / domestic flight / international): ____
3. Trip duration & destination: ____
4. Travel date: ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Species, breed (note brachycephalic!), weight | Required before finalizing | Ask once if missing |
| 2 | Transport mode (car / domestic flight / international) | Required before finalizing | Ask once if missing |
| 3 | Trip duration & destination | Required before finalizing | Ask once if missing |
| 4 | Travel date | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **Carrier Fit** | Pet can stand, turn around completely, and lie comfortably | Verify locally when critical |
| **Microchip + ID** | Check chip registration is current + collar tag with phone number | Verify locally when critical |
| **Car Safety** | Secured crash-tested crate or harness — NEVER loose on lap/front seat | Verify locally when critical |
| **Rest Stops** | Road trips: stop every 2–3 h for water/stretch (cats stay INSIDE carrier) | Verify locally when critical |
| **Temp Cutoff** | Airlines restrict cargo travel in extreme heat/cold (>29 °C / <7 °C typical) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Sedating pets for flights is strongly discouraged by vets/IATA (impairs breathing & balance at altitude).
2. **Avoid:** Brachycephalic breeds (Pug, Frenchie, Persian) face high heat/oxygen risk on flights.
3. **Avoid:** Opening a cat's carrier outside a secured car/room risks instant escape.
4. **Avoid:** Leaving a pet inside a parked car — interior temp jumps +10–15 °C in minutes even with cracked windows.

## 7. Pre-Answer Action Checklist

- [ ] Verify exact airline/destination paperwork & health-certificate validity window.
- [ ] Acclimate pet to the carrier at home for 1–2 weeks with bedding & treats.
- [ ] Pack 2 days extra food, bottled water, meds, waste bags, copies of vaccine records, and recent photo.
- [ ] Confirm vet guidance on motion sickness or calm supplements ahead of time.
- [ ] Label carrier with name, mobile #, destination address, and 'LIVE ANIMAL'.

## 8. Compact Output Template

```markdown
### Pet Road & Flight Travel Checklist — Summary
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
- **Related suite router:** Return to `faber-pets` when the user's request shifts to another task inside Faber Pets.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-pet-travel` — *"Help me with pet road & flight travel checklist. Ask me the quick questions first."*
- `/faber-pet-travel` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-pet-travel` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
