---
name: faber-office-easy
description: Entry point and router for Faber Office Easy (10 specialist skills) — Everyday Google & Office made easy: Docs/Word formatting, simple Sheets/Excel totals, safe Drive sharing, Gmail tips, clean Slides, easy Forms, signing PDFs, phone scanning, calendars, and freeing full cloud storage.
---

# Faber Office Easy Router (`faber-office-easy`)

> **Category:** Non-Tech Guides · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Exact click-by-click menu paths for Google Workspace & Microsoft 365 (`[VERIFY]` minor UI updates), safe Drive sharing defaults, clean PDF exports.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday Google & Office made easy: Docs/Word formatting, simple Sheets/Excel totals, safe Drive sharing, Gmail tips, clean Slides, easy Forms, signing PDFs, phone scanning, calendars, and freeing full cloud storage.

- **Built for:** students, office staff, small-business owners, and everyday people using Google Docs, Sheets, Gmail, Word, Excel, Drive, and PDFs without frustration.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-gdocs-easy` | Clean Formatting, Page Numbers & PDF Export in Docs / Word | Fixes messy margins, jumping images, page numbers, table of contents, and clean PDF saving in plain steps. |
| `faber-gsheets-easy` | Simple Totals, Budgets & Dropdowns in Sheets / Excel | Teaches the 6 everyday spreadsheet tricks (`SUM`, `AVERAGE`, Freeze Header, Currency Format, Dropdowns, Sort/Filter) with zero scary code. |
| `faber-gdrive-share` | Safe Google Drive & OneDrive Sharing (Stop Accidental Leaks) | Explains Viewer vs Commenter vs Editor, 'Anyone with link' risks, and how to revoke old access cleanly. |
| `faber-gmail-easy` | Everyday Gmail Tips: Big Files, Undo Send, Search & Storage | Solves everyday email headaches: 25 MB attachment limits, 30-second Undo Send, finding buried emails fast, and clean signatures. |
| `faber-slides-easy` | Fast, Clean School & Work Slide Decks (Zero Clutter) | Turns dense paragraphs into readable, clean Google Slides / PowerPoint decks in minutes using simple layout rules. |
| `faber-gforms-easy` | Easy RSVP, Order Form & Survey Builder (Google Forms) | Walks through creating a clean form, validating emails/numbers, linking responses to Sheets, and closing submissions cleanly. |
| `faber-pdf-sign` | Fill & Sign Any PDF Form on Phone or Laptop (No Printer!) | Shows exact free built-in tools (Adobe Fill & Sign, Preview on Mac, Chrome/Edge, iPhone Markup) to fill and sign PDFs in 2 minutes. |
| `faber-scan-phone` | Turn Paper Receipts, IDs & Homework Into Crisp Single PDFs | Uses built-in iPhone Notes / Google Drive / Adobe Scan to produce flat, bright, multi-page PDFs (not 12 messy JPEGs). |
| `faber-calendar-easy` | Repeating Reminders, Invites & Shared Family/Work Calendars | Sets up Google/Apple Calendar cleanly so birthdays, bills, appointments, and shared family events never slip through the cracks. |
| `faber-cloud-full` | Fix 'Google / iCloud / OneDrive Storage Full' (Stop Bounced Emails!) | Clears giant forgotten files safely in 10 minutes so Gmail stops rejecting incoming messages without losing real memories. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-office-easy` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Office Easy task do you need?
1. `faber-gdocs-easy` — Clean Formatting, Page Numbers & PDF Export in Docs / Word
2. `faber-gsheets-easy` — Simple Totals, Budgets & Dropdowns in Sheets / Excel
3. `faber-gdrive-share` — Safe Google Drive & OneDrive Sharing (Stop Accidental Leaks)
4. `faber-gmail-easy` — Everyday Gmail Tips: Big Files, Undo Send, Search & Storage
5. `faber-slides-easy` — Fast, Clean School & Work Slide Decks (Zero Clutter)
6. `faber-gforms-easy` — Easy RSVP, Order Form & Survey Builder (Google Forms)
7. `faber-pdf-sign` — Fill & Sign Any PDF Form on Phone or Laptop (No Printer!)
8. `faber-scan-phone` — Turn Paper Receipts, IDs & Homework Into Crisp Single PDFs
9. `faber-calendar-easy` — Repeating Reminders, Invites & Shared Family/Work Calendars
10. `faber-cloud-full` — Fix 'Google / iCloud / OneDrive Storage Full' (Stop Bounced Emails!)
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
- `/faber-office-easy` — *"Help me choose the right Faber Office Easy skill. Ask me quick interactive questions first."*
- `/faber-gdocs-easy` — *"Run clean formatting, page numbers & pdf export in docs / word with real verified baselines."*
- `/faber-cloud-full` — *"Walk me through fix 'google / icloud / onedrive storage full' (stop bounced emails!) step by step."*
