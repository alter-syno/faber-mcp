---
name: faber-clip
description: Entry point and router for Faber Clip (5 specialist skills) — Reusable snippet vaults, side-by-side text diffing, paste/Unicode cleanup, automatic PII/secret redaction, and structured quick notes.
---

# Faber Clip Router (`faber-clip`)

> **Category:** Utilities · **Total Skills:** 6 (1 router + 5 specialists)
> **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
Reusable snippet vaults, side-by-side text diffing, paste/Unicode cleanup, automatic PII/secret redaction, and structured quick notes.

- **Built for:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-snip-save` | Reusable Snippet & Prompt Template Vault | Organizes repeatable commands, code blocks, email replies, and AI prompts with clean placeholders, tags, and instant retrieval. |
| `faber-text-diff` | Precision Text, Config & Contract Diff Analyzer | Compares two versions of code, configs, policies, or drafts, highlighting exact semantic changes while ignoring noise. |
| `faber-text-clean` | Paste Cleaner, Unicode Normalizer & Formatting Repair | Repairs broken PDF line-wraps, smart quotes, zero-width characters, weird indentation, and messy web/email pastes cleanly. |
| `faber-pii-scrub` | PII & Secret Redaction Before Sharing Logs or Docs | Detects and redacts emails, phone numbers, IDs, IP addresses, JWTs, cookies, and API keys from logs, screenshots-text, or docs safely. |
| `faber-quick-notes` | Scratchpad-to-Structured-Note Capture Converter | Turns messy brain-dumps, voice-note transcripts, or fragmented chat snippets into clean, action-ready Markdown notes without inventing details. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-clip` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber Clip task do you need?
1. `faber-snip-save` — Reusable Snippet & Prompt Template Vault
2. `faber-text-diff` — Precision Text, Config & Contract Diff Analyzer
3. `faber-text-clean` — Paste Cleaner, Unicode Normalizer & Formatting Repair
4. `faber-pii-scrub` — PII & Secret Redaction Before Sharing Logs or Docs
5. `faber-quick-notes` — Scratchpad-to-Structured-Note Capture Converter
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-clip` — *"Help me choose the right Faber Clip workflow. Ask me quick interactive questions first."*
- `/faber-snip-save` — *"Run reusable snippet & prompt template vault with a dry-run preview first."*
- `/faber-quick-notes` — *"Design scratchpad-to-structured-note capture converter using verified standards."*
