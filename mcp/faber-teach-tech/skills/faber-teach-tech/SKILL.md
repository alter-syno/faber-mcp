---
name: faber-teach-tech
description: Entry point and router for Faber Teach Tech (10 specialist skills) — Tech education & course design: backward-designed curricula, runnable code labs, objective code rubrics, live-demo prep, capstone specs, debugging quizzes, cohort pacing, office hours, PR feedback, and course launches.
---

# Faber Teach Tech Router (`faber-teach-tech`)

> **Category:** Education & Work · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Backward design (measurable project outcomes first), scaffolded cognitive load, runnable tested code examples, constructive PR feedback.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Tech education & course design: backward-designed curricula, runnable code labs, objective code rubrics, live-demo prep, capstone specs, debugging quizzes, cohort pacing, office hours, PR feedback, and course launches.

- **Built for:** coding bootcamp instructors, tech YouTubers, senior devs mentoring juniors, and CS/IT educators building clear hands-on courses.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-curriculum` | Outcome-Driven Coding Course & Bootcamp Curriculum | Maps a multi-week tech syllabus backward from real deployable projects so every lesson directly unlocks the next milestone. |
| `faber-code-lab` | Scaffolded Hands-On Coding Lab & Starter Repo Spec | Designs progressive coding exercises with starter files, automated unit-test checks, tiered hints, and clean reference solutions. |
| `faber-rubric-code` | Objective Programming Project & Code-Review Rubric | Builds transparent, criterion-referenced grading rubrics covering correctness, edge cases, architecture, readability, tests, and docs. |
| `faber-live-demo` | Bulletproof Live-Coding Lecture & Demo Script | Prepares 24pt readable terminal/IDE layouts, checkpoint git branches, narration beats, and bug-recovery habits for live teaching. |
| `faber-capstone-spec` | Scoped Tech Capstone Project Specification & Milestones | Writes realistic multi-week engineering capstone briefs with weekly checkpoints, MVP vs stretch scope, and demo-day criteria. |
| `faber-quiz-debug` | Concept-Check & Debugging-Scenario Quiz Generator | Creates realistic 'spot the bug / predict the output / pick the right fix' coding questions instead of trivia memorization. |
| `faber-cohort-pace` | Realistic Cohort Schedule, Workload & Retention Pacing | Balances video/lecture time, hands-on coding hours, review buffers, and catch-up weeks so working learners don't burn out and drop out. |
| `faber-office-hrs` | Socratic Tech Office-Hours & Live Debugging Protocol | Guides mentors to unblock stuck learners fast while teaching them HOW to read error messages and debug independently. |
| `faber-feedback-pr` | Constructive Student & Junior-Dev PR Review Guide | Turns code reviews into high-growth learning moments using clear severity labels, positive reinforcement, and actionable micro-examples. |
| `faber-course-launch` | Cohort & Self-Paced Tech Course Beta Launch Plan | Validates demand with a small live beta cohort (10–25 learners) before spending 4 months recording polished studio videos nobody asked for. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-teach-tech` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Teach Tech task do you need?
1. `faber-curriculum` — Outcome-Driven Coding Course & Bootcamp Curriculum
2. `faber-code-lab` — Scaffolded Hands-On Coding Lab & Starter Repo Spec
3. `faber-rubric-code` — Objective Programming Project & Code-Review Rubric
4. `faber-live-demo` — Bulletproof Live-Coding Lecture & Demo Script
5. `faber-capstone-spec` — Scoped Tech Capstone Project Specification & Milestones
6. `faber-quiz-debug` — Concept-Check & Debugging-Scenario Quiz Generator
7. `faber-cohort-pace` — Realistic Cohort Schedule, Workload & Retention Pacing
8. `faber-office-hrs` — Socratic Tech Office-Hours & Live Debugging Protocol
9. `faber-feedback-pr` — Constructive Student & Junior-Dev PR Review Guide
10. `faber-course-launch` — Cohort & Self-Paced Tech Course Beta Launch Plan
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
- `/faber-teach-tech` — *"Help me choose the right Faber Teach Tech skill. Ask me quick interactive questions first."*
- `/faber-curriculum` — *"Run outcome-driven coding course & bootcamp curriculum with real verified baselines."*
- `/faber-course-launch` — *"Walk me through cohort & self-paced tech course beta launch plan step by step."*
