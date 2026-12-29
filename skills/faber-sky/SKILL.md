---
name: faber-sky
description: Entry point and router for Faber Sky (10 specialist skills) — Sky, astronomy & weather literacy: Bortle stargazing, telescope buying, safe eclipse prep, cloud reading, tide/rip safety, heat index, radar/typhoon reading, astrophotography math, golden hour, and AQI air safety.
---

# Faber Sky Router (`faber-sky`)

> **Category:** Outdoors & Science · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Bortle Dark-Sky Scale, ISO 12312-2 solar safety, WMO cloud atlas, NOAA/PAGASA heat-index & tropical cyclone warnings, EPA AQI/PM2.5 bands.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Sky, astronomy & weather literacy: Bortle stargazing, telescope buying, safe eclipse prep, cloud reading, tide/rip safety, heat index, radar/typhoon reading, astrophotography math, golden hour, and AQI air safety.

- **Built for:** stargazers, beachgoers, photographers, commuters, and weather-curious everyday people reading the sky, tides, heat index, and air quality safely.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-night-sky` | Bortle-Matched Naked-Eye & Binocular Stargazing Plan | Plans realistic stargazing targets matched to your actual light-pollution level, moon phase, and gear. |
| `faber-telescope-pick` | Honest Beginner Telescope & Mount Buyer's Guide | Steers beginners away from wobbly '675× magnification!' department-store traps toward real aperture and rock-solid mounts. |
| `faber-eclipse-plan` | Safe Solar & Lunar Eclipse Viewing & Timing Guide | Provides strict ISO 12312-2 eye-safety rules, pinhole projection alternatives, and exact timing checklists for solar and lunar eclipses. |
| `faber-cloud-read` | Practical Cloud Identification & Local Weather Shift Guide | Helps read cloud families (cumulonimbus, cirrus, altocumulus, shelf clouds) and wind/pressure cues to spot incoming rain or squalls. |
| `faber-tide-plan` | Tide Chart Reading & Beach Rip-Current Safety Guide | Decodes tide tables, spring/neap tidal ranges, and rip-current survival rules for swimmers, tide-poolers, and coastal boaters. |
| `faber-heat-index` | Heat Index, Wet-Bulb & Outdoor Heat-Safety Planner | Calculates practical heat-stress risk from temperature + humidity and sets hydration, shade, and work/exercise cutoffs. |
| `faber-rain-radar` | Doppler Radar, Typhoon Cone & Flood-Alert Interpreter | Explains what Doppler reflectivity colors, typhoon 'cone of uncertainty', and official rainfall color advisories actually mean. |
| `faber-astro-photo` | Phone & DSLR Night-Sky / Milky Way Settings Guide | Calculates sharp star shutter speeds (NPF / 500 rule), ISO, focus, and stacking workflow for phones and mirrorless/DSLR cameras. |
| `faber-sunrise-golden` | Golden Hour, Blue Hour & Sun-Angle Shoot Planner | Plans exact arrival windows, sun direction (front/side/backlight), and twilight stages for outdoor photography, hikes, or events. |
| `faber-aqi-plan` | AQI / PM2.5 Air Quality, Mask & Indoor Filtration Guide | Translates live AQI/PM2.5 numbers into clear outdoor activity adjustments, real mask ratings (N95/KF94), and HEPA purifier sizing. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-sky` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Sky task do you need?
1. `faber-night-sky` — Bortle-Matched Naked-Eye & Binocular Stargazing Plan
2. `faber-telescope-pick` — Honest Beginner Telescope & Mount Buyer's Guide
3. `faber-eclipse-plan` — Safe Solar & Lunar Eclipse Viewing & Timing Guide
4. `faber-cloud-read` — Practical Cloud Identification & Local Weather Shift Guide
5. `faber-tide-plan` — Tide Chart Reading & Beach Rip-Current Safety Guide
6. `faber-heat-index` — Heat Index, Wet-Bulb & Outdoor Heat-Safety Planner
7. `faber-rain-radar` — Doppler Radar, Typhoon Cone & Flood-Alert Interpreter
8. `faber-astro-photo` — Phone & DSLR Night-Sky / Milky Way Settings Guide
9. `faber-sunrise-golden` — Golden Hour, Blue Hour & Sun-Angle Shoot Planner
10. `faber-aqi-plan` — AQI / PM2.5 Air Quality, Mask & Indoor Filtration Guide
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
- `/faber-sky` — *"Help me choose the right Faber Sky skill. Ask me quick interactive questions first."*
- `/faber-night-sky` — *"Run bortle-matched naked-eye & binocular stargazing plan with real verified baselines."*
- `/faber-aqi-plan` — *"Walk me through aqi / pm2.5 air quality, mask & indoor filtration guide step by step."*
