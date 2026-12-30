---
name: faber-video
description: Entry point and router for Faber Video (10 specialist skills) — Video production & editing: shot lists, edit pacing, B-roll plans, dialogue audio cleanup, short-form hooks, YouTube retention, 3-point lighting, color/LUTs, export specs, and mini-doc structure.
---

# Faber Video Router (`faber-video`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** 180-degree shutter rule, loudness targets (-14 LUFS web / -1 dBTP), retention-first structure, exact codec/bitrate export specs.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Video production & editing: shot lists, edit pacing, B-roll plans, dialogue audio cleanup, short-form hooks, YouTube retention, 3-point lighting, color/LUTs, export specs, and mini-doc structure.

- **Built for:** video creators, indie filmmakers, educators, and editors planning shoots, crisp audio, tight pacing, Shorts/Reels, and clean exports.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-shot-list` | Pre-Shoot Shot List & Camera Blocking Sheet | Turns a script or idea into an ordered, location-grouped shot list (Wide/Medium/Close/Insert) so shoot days finish on time. |
| `faber-edit-pace` | Tight Video Editing Pacing & Cut-Rhythm Guide | Cuts dead air, awkward pauses, and rambling tangents using J-cuts, L-cuts, pattern interrupts, and sound risers. |
| `faber-broll-plan` | Purposeful B-Roll & Visual Cutaway Planner | Maps specific, story-advancing B-roll shots to each script line so footage proves what you're saying instead of generic stock wallpaper. |
| `faber-audio-clean` | Crisp Dialogue Audio Chain & Loudness Mixing (-14 LUFS) | Fixes echoey rooms, mic hiss, harsh 'S' sounds, and overpowering music using a simple 5-step dialogue chain. |
| `faber-short-hook` | 3-Second Short-Form Hook & Loop Script (Reels / TikTok / Shorts) | Crafts instant visual + spoken hooks, tight 30–60s pacing, and clean caption safe zones for vertical video. |
| `faber-yt-retention` | YouTube Retention Script & Packaging Blueprint | Aligns title, thumbnail promise, 30-second intro payoff, and mid-video open loops so viewers watch past the 30s cliff. |
| `faber-lighting-3pt` | Budget 3-Point & Practical YouTube Desk Lighting | Sets up Key, Fill, Hair/Rim, and warm practical background lights for crisp depth even in tiny bedrooms. |
| `faber-color-lut` | Clean Video Color Correction, Rec.709 & Subtle LUTs | Matches multi-camera clips, converts Log footage cleanly to Rec.709, and applies tasteful LUTs without crushing skin tones. |
| `faber-export-spec` | Zero-Banding Video Export Settings (YouTube / Reels / Web) | Gives exact resolution, frame-rate, codec (`H.264`/`H.265`/`ProRes`), bitrate, and audio export settings per platform. |
| `faber-docu-struct` | Mini-Documentary & Founder-Story Narrative Structure | Shapes real interviews, conflict, turning points, and archival B-roll into a compelling 3–15 minute story. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-video` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Video task do you need?
1. `faber-shot-list` — Pre-Shoot Shot List & Camera Blocking Sheet
2. `faber-edit-pace` — Tight Video Editing Pacing & Cut-Rhythm Guide
3. `faber-broll-plan` — Purposeful B-Roll & Visual Cutaway Planner
4. `faber-audio-clean` — Crisp Dialogue Audio Chain & Loudness Mixing (-14 LUFS)
5. `faber-short-hook` — 3-Second Short-Form Hook & Loop Script (Reels / TikTok / Shorts)
6. `faber-yt-retention` — YouTube Retention Script & Packaging Blueprint
7. `faber-lighting-3pt` — Budget 3-Point & Practical YouTube Desk Lighting
8. `faber-color-lut` — Clean Video Color Correction, Rec.709 & Subtle LUTs
9. `faber-export-spec` — Zero-Banding Video Export Settings (YouTube / Reels / Web)
10. `faber-docu-struct` — Mini-Documentary & Founder-Story Narrative Structure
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
- `/faber-video` — *"Help me choose the right Faber Video skill. Ask me quick interactive questions first."*
- `/faber-shot-list` — *"Run pre-shoot shot list & camera blocking sheet with real verified baselines."*
- `/faber-docu-struct` — *"Walk me through mini-documentary & founder-story narrative structure step by step."*
