---
name: faber-memory
description: Entry point and router for Faber Memory (10 specialist skills) — Family history & legacy preservation: grandparent interviews, family trees, photo-album archiving, heirloom stories, family recipe books, life timelines, voice recording, tape digitization, time capsules, and tributes.
---

# Faber Memory Router (`faber-memory`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Oral History Association interview ethics, archival TIFF/PNG/JPEG + EXIF/IPTC metadata preservation, 3-2-1 family backup rule, GEDCOM genealogy hygiene.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Family history & legacy preservation: grandparent interviews, family trees, photo-album archiving, heirloom stories, family recipe books, life timelines, voice recording, tape digitization, time capsules, and tributes.

- **Built for:** families, adult children, and community historians preserving grandparents' stories, old photos, heirloom recipes, and personal legacies.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-elder-interview` | Warm Grandparent & Elder Oral-History Interview Guide | Creates thoughtful, sensory, low-pressure questions to record a parent's or grandparent's life stories before they're lost. |
| `faber-family-tree` | Clean Family Tree & Genealogy Data Organizer | Structures multi-generation family records (maiden names, dates, places, sources) into clean tables or GEDCOM-ready outlines. |
| `faber-photo-archive` | Physical Family Photo Album Scanning & Archiving Plan | Sets up clean scanning DPI, folder naming, captioning, and 3-2-1 backup so fragile printed albums survive permanently. |
| `faber-heirloom-story` | Heirloom, Letter & Keepsake Provenance Catalog | Documents the real stories, original owners, and care notes behind family jewelry, tools, furniture, medals, and letters. |
| `faber-recipe-book` | Heirloom Family Recipe Standardizer & Cookbook Builder | Turns intuitive 'a handful of this, simmer until right' family recipes into repeatable measurements while preserving the family story. |
| `faber-life-timeline` | Decade-by-Decade Life Story & Milestone Timeline | Maps a person's or family's key chapters, moves, work, and historical context into a clean chronological outline. |
| `faber-voice-preserve` | Clear Phone Audio & Video Setup for Family Interviews | Gets crisp, noise-free voice recordings of loved ones using just a smartphone and household items — zero expensive studio gear. |
| `faber-home-movie` | VHS, Hi8, MiniDV & Old DVD Digitization Planner | Plans safe digitization of aging magnetic tapes and optical discs before tape rot or disc decay makes them unplayable. |
| `faber-time-capsule` | Physical & Digital Family Time-Capsule Curator | Designs meaningful 5-, 10-, or 25-year physical or digital time capsules that actually survive unopened until the target date. |
| `faber-tribute-bio` | Sincere Milestone-Birthday, Retirement & Memorial Tributes | Helps write grounded, deeply personal speeches or written tributes built from real anecdotes — zero hollow clichés. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-memory` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Memory task do you need?
1. `faber-elder-interview` — Warm Grandparent & Elder Oral-History Interview Guide
2. `faber-family-tree` — Clean Family Tree & Genealogy Data Organizer
3. `faber-photo-archive` — Physical Family Photo Album Scanning & Archiving Plan
4. `faber-heirloom-story` — Heirloom, Letter & Keepsake Provenance Catalog
5. `faber-recipe-book` — Heirloom Family Recipe Standardizer & Cookbook Builder
6. `faber-life-timeline` — Decade-by-Decade Life Story & Milestone Timeline
7. `faber-voice-preserve` — Clear Phone Audio & Video Setup for Family Interviews
8. `faber-home-movie` — VHS, Hi8, MiniDV & Old DVD Digitization Planner
9. `faber-time-capsule` — Physical & Digital Family Time-Capsule Curator
10. `faber-tribute-bio` — Sincere Milestone-Birthday, Retirement & Memorial Tributes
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
- `/faber-memory` — *"Help me choose the right Faber Memory skill. Ask me quick interactive questions first."*
- `/faber-elder-interview` — *"Run warm grandparent & elder oral-history interview guide with real verified baselines."*
- `/faber-tribute-bio` — *"Walk me through sincere milestone-birthday, retirement & memorial tributes step by step."*
