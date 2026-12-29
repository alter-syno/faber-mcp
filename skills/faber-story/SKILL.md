---
name: faber-story
description: Entry point and router for Faber Story (10 specialist skills) — Fiction craft & tabletop RPG toolkit: world bibles, character arcs, plot-hole audits, scene tension, magic/tech rules, RPG NPCs, 30-min session prep, mystery clues, dialogue voice, and lore timelines.
---

# Faber Story Router (`faber-story`)

> **Category:** Creative · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Causal scene-sequel craft, Brandon Sanderson Laws of Magic, Sly Flourish Lazy GM prep, Alexandrian Three-Clue Rule, zero purple prose / AI-slop tropes.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Fiction craft & tabletop RPG toolkit: world bibles, character arcs, plot-hole audits, scene tension, magic/tech rules, RPG NPCs, 30-min session prep, mystery clues, dialogue voice, and lore timelines.

- **Built for:** fiction writers, web-novelists, screenwriters, comic creators, and tabletop RPG game masters building coherent worlds and sharp scenes.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-world-bible` | Coherent Worldbuilding Bible & Ripple Checker | Builds grounded geography, economy, culture, and institutions where one core premise ripples logically into daily life. |
| `faber-char-arc` | Character Want-vs-Need, Flaw & Transformation Arc | Designs three-dimensional protagonists and antagonists with concrete goals, blind spots, and earned change. |
| `faber-plot-holes` | Draft Continuity, Causality & Motivation Stress-Tester | Hunts down timeline contradictions, convenient coincidences, idiot-plot choices, and dropped subplots in your outline or chapters. |
| `faber-scene-tension` | Scene Tension, Stakes & Subtext Sharpening | Diagnoses flat, talky, or exposition-heavy scenes and raises friction through conflicting goals, ticking clocks, and subtext. |
| `faber-magic-rules` | Consistent Magic & Sci-Fi Tech System Designer | Designs memorable magic or sci-fi systems anchored to clear costs, limits, failure modes, and social impact. |
| `faber-npc-forge` | 4-Line Table-Ready Tabletop RPG NPC Generator | Creates memorable, immediately playable RPG NPCs with distinct voice cues, wants, secrets, and hooks — zero 3-page backstories. |
| `faber-session-prep` | 30-Minute Lazy-GM Tabletop Session Blueprint | Preps a flexible, player-driven RPG session (strong start, 3–5 secrets/clues, locations, encounters, treasure) without railroading. |
| `faber-mystery-clues` | Fair-Play Mystery Clue Chain & Three-Clue Rule Builder | Designs solvable detective plots and RPG investigations with redundant clues, clean motives, and fair red herrings. |
| `faber-dialogue-voice` | Distinct Character Dialogue & Subtext Polisher | Sharpens dialogue so each character has distinct rhythm, vocabulary, and conversational tactics without heavy dialect caricatures. |
| `faber-lore-timeline` | Story & World Continuity Timeline Tracker | Tracks dates, character ages, travel times, and overlapping events in a clean table to catch math slips before publishing. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-story` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Story task do you need?
1. `faber-world-bible` — Coherent Worldbuilding Bible & Ripple Checker
2. `faber-char-arc` — Character Want-vs-Need, Flaw & Transformation Arc
3. `faber-plot-holes` — Draft Continuity, Causality & Motivation Stress-Tester
4. `faber-scene-tension` — Scene Tension, Stakes & Subtext Sharpening
5. `faber-magic-rules` — Consistent Magic & Sci-Fi Tech System Designer
6. `faber-npc-forge` — 4-Line Table-Ready Tabletop RPG NPC Generator
7. `faber-session-prep` — 30-Minute Lazy-GM Tabletop Session Blueprint
8. `faber-mystery-clues` — Fair-Play Mystery Clue Chain & Three-Clue Rule Builder
9. `faber-dialogue-voice` — Distinct Character Dialogue & Subtext Polisher
10. `faber-lore-timeline` — Story & World Continuity Timeline Tracker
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
- `/faber-story` — *"Help me choose the right Faber Story skill. Ask me quick interactive questions first."*
- `/faber-world-bible` — *"Run coherent worldbuilding bible & ripple checker with real verified baselines."*
- `/faber-lore-timeline` — *"Walk me through story & world continuity timeline tracker step by step."*
