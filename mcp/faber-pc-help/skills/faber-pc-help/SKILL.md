---
name: faber-pc-help
description: Entry point and router for Faber PC Help (10 specialist skills) — Plain-English Windows & Mac help: slow laptops, offline printers, Wi-Fi fixes, finding downloads, safe updates, TV/projector screens, Zoom/Meet audio, fake virus popups, USB drives, and simple laptop buying.
---

# Faber PC Help Router (`faber-pc-help`)

> **Category:** Non-Tech Guides · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact plain-English Windows 11 & macOS menu paths (`[VERIFY]` minor OS version differences), zero scary registry/terminal hacks unless safe & explained.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Plain-English Windows & Mac help: slow laptops, offline printers, Wi-Fi fixes, finding downloads, safe updates, TV/projector screens, Zoom/Meet audio, fake virus popups, USB drives, and simple laptop buying.

- **Built for:** everyday Windows and Mac laptop users fixing printers, Wi-Fi, slow computers, Zoom calls, downloads, and fake virus popups without tech jargon.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-pc-slow` | Plain-English Fix for a Slow, Freezing Laptop | Fixes sluggish Windows/Mac laptops using 5 safe built-in checks (real Restart, Startup apps, full disk, browser tabs) with zero scary commands. |
| `faber-pc-printer` | Fix 'Printer Offline', Wi-Fi Setup & Scanning to PDF | Solves the #1 household tech headache (printer showing offline, stuck print queue, wrong Wi-Fi band, scanning) step-by-step. |
| `faber-pc-wifi` | Fix 'Connected, No Internet' & Slow Home Wi-Fi | Walks through the exact modem-then-router restart order, quick isolation test (one device vs whole house), and dead-zone fixes. |
| `faber-pc-files` | Find Missing Downloads, Unzip Folders & Copy to USB | Explains simply where downloaded files land, how to extract `.zip` folders properly, and how to move files without losing them. |
| `faber-pc-update` | Safe Windows & Mac Update Guide (Zero Lost Work) | Shows how to schedule updates at night, save open work cleanly, and handle an update that seems stuck without hard-killing the PC. |
| `faber-pc-screen` | Connect Laptop to TV, Projector or 2nd Monitor Easily | Guides HDMI/USB-C connections, Duplicate vs Extend switching, audio-to-TV routing, and fixing tiny or blurry text. |
| `faber-pc-zoom` | 5-Minute Pre-Call Fix for Zoom, Google Meet & Teams | Fixes 'no mic', 'black camera', 'echo', and 'wrong screen shared' fast right before an important video call. |
| `faber-pc-popup` | Close Fake 'YOUR PC HAS 5 VIRUSES!' Scare Popups Safely | Calms panic and shows exact keyboard shortcuts to close fullscreen browser scam popups without calling fake tech-support numbers. |
| `faber-pc-usb` | Safe USB Flash Drive Eject, Format & Recycle Bin Recovery | Protects flash drives from corruption, explains `exFAT` for Mac+Windows sharing, and recovers accidentally deleted files. |
| `faber-pc-buy-simple` | Plain-English School & Work Laptop Buyer's Guide | Translates confusing CPU/RAM/SSD specs into 4 simple checkpoints so non-techy buyers don't get stuck with a sluggish bargain laptop. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-pc-help` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber PC Help task do you need?
1. `faber-pc-slow` — Plain-English Fix for a Slow, Freezing Laptop
2. `faber-pc-printer` — Fix 'Printer Offline', Wi-Fi Setup & Scanning to PDF
3. `faber-pc-wifi` — Fix 'Connected, No Internet' & Slow Home Wi-Fi
4. `faber-pc-files` — Find Missing Downloads, Unzip Folders & Copy to USB
5. `faber-pc-update` — Safe Windows & Mac Update Guide (Zero Lost Work)
6. `faber-pc-screen` — Connect Laptop to TV, Projector or 2nd Monitor Easily
7. `faber-pc-zoom` — 5-Minute Pre-Call Fix for Zoom, Google Meet & Teams
8. `faber-pc-popup` — Close Fake 'YOUR PC HAS 5 VIRUSES!' Scare Popups Safely
9. `faber-pc-usb` — Safe USB Flash Drive Eject, Format & Recycle Bin Recovery
10. `faber-pc-buy-simple` — Plain-English School & Work Laptop Buyer's Guide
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
- `/faber-pc-help` — *"Help me choose the right Faber PC Help skill. Ask me quick interactive questions first."*
- `/faber-pc-slow` — *"Run plain-english fix for a slow, freezing laptop with real verified baselines."*
- `/faber-pc-buy-simple` — *"Walk me through plain-english school & work laptop buyer's guide step by step."*
