---
name: faber-ux-res
description: Entry point and router for Faber UX Res (10 specialist skills) — UX research & IA: non-leading user interviews, 5-user usability tests, card sorting, journey maps, sitemaps, JTBD mapping, heuristic evaluations, prototype tests, diary studies, and insight synthesis.
---

# Faber UX Res Router (`faber-ux-res`)

> **Category:** Product & Data · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Non-leading Mom-Test interviewing, Nielsen's 10 Usability Heuristics, 5-user usability testing economics, evidence-grounded synthesis.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
UX research & IA: non-leading user interviews, 5-user usability tests, card sorting, journey maps, sitemaps, JTBD mapping, heuristic evaluations, prototype tests, diary studies, and insight synthesis.

- **Built for:** UX researchers, product designers, and founders running unbiased user interviews, usability tests, card sorts, and heuristic evaluations.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-user-intv` | Non-Leading User Discovery Interview Guide (Mom-Test Style) | Writes 8–10 past-behavior interview questions that uncover real workflows and pain instead of polite fake compliments. |
| `faber-usab-test` | 5-User Moderated / Unmoderated Usability Test Script | Creates realistic, non-hinting task scenarios, think-aloud instructions, and severity scoring to catch 80% of UX blockers fast. |
| `faber-card-sort` | Open & Closed Card-Sorting Study Plan for Navigation | Designs a 25–45 card sorting exercise to discover how real users mentally group menus, settings, and help-center topics. |
| `faber-journey-map` | Evidence-Based Customer Journey & Friction Map | Maps user stages, actions, thoughts, emotions, touchpoints, and backstage gaps from real research data (zero fictional fluff). |
| `faber-ia-sitemap` | Clean Information Architecture (IA) & Sitemap Blueprint | Organizes top-level navigation, URL hierarchy, search/filters, and cross-links so users always know where they are and where to go next. |
| `faber-jtbd-map` | Jobs-to-be-Done (JTBD) Switch & Outcome Map | Uncovers the real functional, emotional, and social job users 'hire' your product for, plus the 4 Forces of Progress. |
| `faber-heur-eval` | Nielsen 10-Heuristic UX & Usability Inspection | Evaluates an existing app screen or flow systematically against Jakob Nielsen's 10 Usability Heuristics with severity ratings (0–4). |
| `faber-proto-test` | Low-Fidelity Prototype Testing & Fast Iteration Plan | Tests rough wireframes/clickable prototypes in 48 hours to validate flow clarity before writing a single line of production code. |
| `faber-diary-study` | Lightweight 7–14 Day Longitudinal Diary Study Plan | Captures real in-the-moment habits, triggers, and workarounds over time that 30-minute lab interviews miss. |
| `faber-res-synth` | Evidence-Backed UX Research Synthesis & Action Readout | Turns messy interview transcripts and test notes into a tight 1-page affinity readout linking verbatim quotes directly to product decisions. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-ux-res` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber UX Res task do you need?
1. `faber-user-intv` — Non-Leading User Discovery Interview Guide (Mom-Test Style)
2. `faber-usab-test` — 5-User Moderated / Unmoderated Usability Test Script
3. `faber-card-sort` — Open & Closed Card-Sorting Study Plan for Navigation
4. `faber-journey-map` — Evidence-Based Customer Journey & Friction Map
5. `faber-ia-sitemap` — Clean Information Architecture (IA) & Sitemap Blueprint
6. `faber-jtbd-map` — Jobs-to-be-Done (JTBD) Switch & Outcome Map
7. `faber-heur-eval` — Nielsen 10-Heuristic UX & Usability Inspection
8. `faber-proto-test` — Low-Fidelity Prototype Testing & Fast Iteration Plan
9. `faber-diary-study` — Lightweight 7–14 Day Longitudinal Diary Study Plan
10. `faber-res-synth` — Evidence-Backed UX Research Synthesis & Action Readout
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
- `/faber-ux-res` — *"Help me choose the right Faber UX Res skill. Ask me quick interactive questions first."*
- `/faber-user-intv` — *"Run non-leading user discovery interview guide (mom-test style) with real verified baselines."*
- `/faber-res-synth` — *"Walk me through evidence-backed ux research synthesis & action readout step by step."*
