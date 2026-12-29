---
name: faber-lang-learn
description: Entry point and router for Faber Lang Learn (10 specialist skills) — Practical language learning: survival phrase packs, live conversation drills, plain grammar, pronunciation tips, context vocab, shadowing plans, writing feedback, travel/work phrases, and 15-min daily routines.
---

# Faber Lang Learn Router (`faber-lang-learn`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** CEFR A1–C1 calibration, high-frequency communicative chunks, IPA + plain phonetic guides, natural native register (polite vs casual).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Practical language learning: survival phrase packs, live conversation drills, plain grammar, pronunciation tips, context vocab, shadowing plans, writing feedback, travel/work phrases, and 15-min daily routines.

- **Built for:** everyday learners, travelers, expats, and workers learning to speak and understand a new language practically.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-phrase-pack` | High-Frequency Survival Phrase Pack with Phonetics | Builds 15–25 immediately usable phrases for a specific real-life situation with literal meaning, polite register, and easy pronunciation. |
| `faber-conv-drill` | Interactive Real-Life Roleplay & Gentle Feedback | Runs a realistic back-and-forth conversation drill in your target language, correcting mistakes gently after each turn. |
| `faber-grammar-plain` | Plain-Language Grammar Explainer (Zero Dry Jargon) | Explains one confusing grammar rule clearly using 5 everyday examples, 1 contrast table, and a 3-question quick check. |
| `faber-pronounce-tip` | Accent, Sound-Trap & Mouth-Position Drill Coach | Breaks down tricky target-language sounds (rolled R, tones, nasal vowels, pitch accent) into physical tongue/lip steps and minimal-pair drills. |
| `faber-vocab-context` | Context-First Vocabulary Mini-Dialogue Builder | Teaches 10–15 practical words inside a natural short dialogue + spaced-review prompts instead of forgettable word lists. |
| `faber-shadow-plan` | 10-Minute Audio Shadowing & Listening Routine | Builds a simple daily shadowing routine to improve speaking rhythm, speed, and natural listening comprehension. |
| `faber-mistake-fix` | Natural Native Sentence Rewriter & Error Coach | Polishes sentences you wrote in your target language into both a light fix and a natural native version with clear explanations. |
| `faber-travel-phrases` | Country-Specific Travel, Allergy & Emergency Phrase Card | Creates a compact phone/printable phrase card for airports, transit, hotels, food allergies, and clinics in any destination. |
| `faber-work-phrases` | Polite Workplace Email, Meeting & Small-Talk Phrasebook | Equips non-native speakers with natural, confident phrases for meetings, polite disagreement, follow-ups, and small talk. |
| `faber-daily-15min` | Stickable 15-Minute-a-Day Language Routine | Designs a realistic, zero-burnout daily micro-routine balancing listening, speaking, and review around a busy schedule. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-lang-learn` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Lang Learn task do you need?
1. `faber-phrase-pack` — High-Frequency Survival Phrase Pack with Phonetics
2. `faber-conv-drill` — Interactive Real-Life Roleplay & Gentle Feedback
3. `faber-grammar-plain` — Plain-Language Grammar Explainer (Zero Dry Jargon)
4. `faber-pronounce-tip` — Accent, Sound-Trap & Mouth-Position Drill Coach
5. `faber-vocab-context` — Context-First Vocabulary Mini-Dialogue Builder
6. `faber-shadow-plan` — 10-Minute Audio Shadowing & Listening Routine
7. `faber-mistake-fix` — Natural Native Sentence Rewriter & Error Coach
8. `faber-travel-phrases` — Country-Specific Travel, Allergy & Emergency Phrase Card
9. `faber-work-phrases` — Polite Workplace Email, Meeting & Small-Talk Phrasebook
10. `faber-daily-15min` — Stickable 15-Minute-a-Day Language Routine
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
- `/faber-lang-learn` — *"Help me choose the right Faber Lang Learn skill. Ask me quick interactive questions first."*
- `/faber-phrase-pack` — *"Run high-frequency survival phrase pack with phonetics with real verified baselines."*
- `/faber-daily-15min` — *"Walk me through stickable 15-minute-a-day language routine step by step."*
