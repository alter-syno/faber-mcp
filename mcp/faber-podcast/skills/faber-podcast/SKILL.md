---
name: faber-podcast
description: Entry point and router for Faber Podcast (10 specialist skills) — Podcast production & hosting: show concepts, episode outlines, guest prep, mic/audio chains, timestamped show notes, clip selection, sponsor kits, RSS launch, co-host flow, and repurposing.
---

# Faber Podcast Router (`faber-podcast`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Podcast loudness standards (-16 LUFS stereo / -19 LUFS mono, -1 dBTP), RSS/Apple/Spotify spec compliance (`[VERIFY]`), genuine interview craft.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Podcast production & hosting: show concepts, episode outlines, guest prep, mic/audio chains, timestamped show notes, clip selection, sponsor kits, RSS launch, co-host flow, and repurposing.

- **Built for:** podcasters, interview hosts, and audio creators launching shows, prepping guests, dialing mic chains, and repurposing episodes.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-show-concept` | Focused Podcast Concept, Format & 10-Episode Runway | Validates a tight show premise, ideal listener, realistic cadence, and first 10 episode topics before buying gear. |
| `faber-ep-outline` | Tight Episode Outline & Story-Arc Builder | Structures solo or interview episodes with a 30-second cold-open hook, 3–4 crisp segments, and a clean memorable close. |
| `faber-guest-prep` | High-Signal Guest Research, Invite & Question Sheet | Crafts non-spammy guest invites, fresh non-Googleable interview questions, and a 1-page tech-prep email so guests sound great. |
| `faber-mic-chain` | Clean Podcast Mic Setup, Room Control & -16 LUFS Chain | Guides dynamic-mic choice, pop-filter distance, separate-track recording, and exact podcast loudness targets. |
| `faber-show-notes` | Scannable Episode Show Notes, Chapters & Links | Writes SEO-friendly episode descriptions, clickable `00:00` chapter timestamps, verified guest links, and key takeaways. |
| `faber-clip-cut` | Viral-Ready Podcast Video & Audio Clip Selector | Finds the 3–5 highest-retention 30–60s standalone moments from an episode transcript with clean start/end cuts and hook captions. |
| `faber-sponsor-kit` | Honest Podcast Media Kit & Sponsor Pitch Sheet | Builds a clean 1-page media kit with real download/listener stats, audience profile, ad-slot formats, and fair CPM/flat-rate pricing. |
| `faber-rss-launch` | Clean Podcast RSS, Cover Art & Directory Launch Checklist | Walks through hosting, `3000×3000` cover art specs, ID3 tags, trailer episode, and Apple/Spotify/YouTube submission. |
| `faber-cohost-flow` | Co-Hosted Podcast Chemistry, Roles & Crosstalk Rules | Sets clear host roles (driver vs challenger), handoff cues, and pre-show prep so co-hosts sound lively without talking over each other. |
| `faber-ep-repurpose` | 1-Episode-to-7-Assets Content Repurposing System | Turns one recorded podcast episode into show notes, 3 short clips, 1 newsletter issue, 1 blog post, and 2 social posts without sounding repetitive. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-podcast` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Podcast task do you need?
1. `faber-show-concept` — Focused Podcast Concept, Format & 10-Episode Runway
2. `faber-ep-outline` — Tight Episode Outline & Story-Arc Builder
3. `faber-guest-prep` — High-Signal Guest Research, Invite & Question Sheet
4. `faber-mic-chain` — Clean Podcast Mic Setup, Room Control & -16 LUFS Chain
5. `faber-show-notes` — Scannable Episode Show Notes, Chapters & Links
6. `faber-clip-cut` — Viral-Ready Podcast Video & Audio Clip Selector
7. `faber-sponsor-kit` — Honest Podcast Media Kit & Sponsor Pitch Sheet
8. `faber-rss-launch` — Clean Podcast RSS, Cover Art & Directory Launch Checklist
9. `faber-cohost-flow` — Co-Hosted Podcast Chemistry, Roles & Crosstalk Rules
10. `faber-ep-repurpose` — 1-Episode-to-7-Assets Content Repurposing System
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
- `/faber-podcast` — *"Help me choose the right Faber Podcast skill. Ask me quick interactive questions first."*
- `/faber-show-concept` — *"Run focused podcast concept, format & 10-episode runway with real verified baselines."*
- `/faber-ep-repurpose` — *"Walk me through 1-episode-to-7-assets content repurposing system step by step."*
