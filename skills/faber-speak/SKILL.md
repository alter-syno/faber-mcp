---
name: faber-speak
description: Entry point and router for Faber Speak (10 specialist skills) — Everyday public speaking & hosting: emcee scripts, 3-min speeches, 60-sec toasts, pre-stage nerve resets, story hooks, voice/pause pacing, tough Q&A handling, eulogy delivery, panel moderation, and 30-sec intros.
---

# Faber Speak Router (`faber-speak`)

> **Category:** Writing & Comms · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Spoken cadence math (~130 words/minute), ear-friendly short sentences, breath/pause cue notation, zero stiff essay phrasing.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday public speaking & hosting: emcee scripts, 3-min speeches, 60-sec toasts, pre-stage nerve resets, story hooks, voice/pause pacing, tough Q&A handling, eulogy delivery, panel moderation, and 30-sec intros.

- **Built for:** everyday speakers, students, event emcees, best men/maids of honor, and community hosts speaking clearly and calmly in front of people.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-emcee-host` | Ready-to-Read Event Emcee & Program Host Script | Writes warm, natural event hosting scripts with crisp transitions, speaker intros, housekeeping cues, and emergency ad-libs. |
| `faber-speech-3min` | Tight 3-Minute Speech Builder (~380–420 Words) | Crafts a memorable 3-minute talk (graduation, award acceptance, club presentation) with 1 hook, 2–3 clear beats, and a strong landing. |
| `faber-toast-write` | Warm 60-Second Birthday, Anniversary & Farewell Toast | Writes genuine, concise 1-minute toasts (~130 words) that land warmly without dragging. |
| `faber-nerves-calm` | Pre-Stage Nerves, Breathing & First-Line Anchor Routine | Gives a practical 5-minute physical reset (slow exhale, posture, hydration, first-sentence anchor) so shaking hands and racing hearts settle fast. |
| `faber-story-hook` | Attention-Grabbing Speech & Presentation Opening Hooks | Replaces boring 'Today I'm going to talk about...' openings with 4 concrete human-moment, contrast, or question hooks. |
| `faber-voice-pace` | Spoken Script Pacing, Pause & Emphasis Markup | Marks up your existing draft speech with `[PAUSE]`, bold emphasis words, breath breaks, and slower pacing cues so it sounds natural on mic. |
| `faber-qna-handle` | Calm, Sharp Audience Q&A Handling Playbook | Prepares graceful techniques for tough, rambling, off-topic, or 'I don't know' audience questions. |
| `faber-eulogy-deliver` | Gentle Eulogy Delivery & Backup-Reader Plan | Helps format a tribute script for large-print easy reading, emotional pause buffers, and a seamless backup reader if tears hit. |
| `faber-panel-mod` | Lively, On-Time Panel Discussion Moderator Plan | Designs crisp panelist intros, balanced non-generic questions, polite interruption cues for long talkers, and audience Q&A timing. |
| `faber-intro-30sec` | Natural 30-Second Self-Introduction Builder | Crafts a relaxed, memorable 30-second intro for networking mixers, new classes, job interviews, or first day on a team. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-speak` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Speak task do you need?
1. `faber-emcee-host` — Ready-to-Read Event Emcee & Program Host Script
2. `faber-speech-3min` — Tight 3-Minute Speech Builder (~380–420 Words)
3. `faber-toast-write` — Warm 60-Second Birthday, Anniversary & Farewell Toast
4. `faber-nerves-calm` — Pre-Stage Nerves, Breathing & First-Line Anchor Routine
5. `faber-story-hook` — Attention-Grabbing Speech & Presentation Opening Hooks
6. `faber-voice-pace` — Spoken Script Pacing, Pause & Emphasis Markup
7. `faber-qna-handle` — Calm, Sharp Audience Q&A Handling Playbook
8. `faber-eulogy-deliver` — Gentle Eulogy Delivery & Backup-Reader Plan
9. `faber-panel-mod` — Lively, On-Time Panel Discussion Moderator Plan
10. `faber-intro-30sec` — Natural 30-Second Self-Introduction Builder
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
- `/faber-speak` — *"Help me choose the right Faber Speak skill. Ask me quick interactive questions first."*
- `/faber-emcee-host` — *"Run ready-to-read event emcee & program host script with real verified baselines."*
- `/faber-intro-30sec` — *"Walk me through natural 30-second self-introduction builder step by step."*
