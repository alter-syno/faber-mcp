---
name: faber-trail-nav
description: Sets up offline topo maps (AllTrails/Gaia/Organic Maps), power management, and quick junction checks so you never take a wrong fork. Part of Faber Outdoor (Everyday).
---

# Offline Trail Maps, GPX & Basic Compass Navigation (`faber-trail-nav`)

> **Suite:** Faber Outdoor · **Category:** Everyday · **Standards:** The Ten Essentials, Leave No Trace 7 Principles, CDC backcountry water treatment basics, strict turnaround-time & weather safety.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Sets up offline topo maps (AllTrails/Gaia/Organic Maps), power management, and quick junction checks so you never take a wrong fork.

- **Target audience:** day hikers, weekend campers, and beginner backpackers planning safe trails, gear lists, water treatment, and weather turnarounds.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Offline Trail Maps, GPX & Basic Compass Navigation:
1. Phone OS & preferred map app (Organic Maps / Gaia GPS / AllTrails / Garmin): ____
2. Trail terrain (well-marked park vs faint alpine ridge): ____
3. Phone battery & power bank: ____
4. Comfort with paper map & compass: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Phone OS & preferred map app (Organic Maps / Gaia GPS / AllTrails / Garmin) | Required before finalizing | Ask once if missing |
| 2 | Trail terrain (well-marked park vs faint alpine ridge) | Required before finalizing | Ask once if missing |
| 3 | Phone battery & power bank | Required before finalizing | Ask once if missing |
| 4 | Comfort with paper map & compass | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Download + Test in Airplane Mode** | Download the exact topo tile + GPX route over home Wi-Fi, then switch phone to **Airplane Mode** and verify the map zooms cleanly BEFORE leaving | Verify online / official primary source when live |
| **Airplane Mode Saves 3× Battery** | GPS works with zero cell signal — Airplane Mode stops the phone burning battery hunting for towers | Verify online / official primary source when live |
| **Junction Pause Habit** | Pause at every trail fork, check both trail sign and offline GPS arrow, and look back periodically so return landmarks look familiar | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Assuming you'll have 4G signal on a mountain ridge to load Google Maps.
2. **Avoid:** Following an unverified user-uploaded social-media track off-trail.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Download + Test in Airplane Mode) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Assuming you'll have 4G signal on a mountain ridge to load Google Maps).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Offline Trail Maps, GPX & Basic Compass Navigation — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-outdoor` when the user's request shifts to another task inside Faber Outdoor.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-trail-nav` — *"Help me with offline trail maps, gpx & basic compass navigation. Ask me the quick interactive questions first."*
- `/faber-trail-nav` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-trail-nav` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
