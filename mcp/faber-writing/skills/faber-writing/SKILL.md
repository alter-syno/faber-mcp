---
name: faber-writing
description: Entry point and router for Faber Writing (10 specialist skills) — High-craft writing & docs: technical docs, API references, case studies, whitepapers, UX microcopy, plain-language rewrites, press releases, FAQs, style guides, and multi-pass proofing.
---

# Faber Writing Router (`faber-writing`)

> **Category:** Writing & Comms · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Diátaxis documentation framework, OpenAPI/REST error conventions, Plain Language guidelines, inverted-pyramid journalism, zero AI-slop prose.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
High-craft writing & docs: technical docs, API references, case studies, whitepapers, UX microcopy, plain-language rewrites, press releases, FAQs, style guides, and multi-pass proofing.

- **Built for:** engineers, writers, product teams, founders, and students writing crisp technical docs, API guides, UX copy, case studies, and plain-language edits.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-tech-doc` | Diátaxis Technical Doc, Architecture & Runbook Writer | Writes clean, accurate tutorials, how-to guides, architecture explainers, and ops runbooks engineers actually trust. |
| `faber-api-doc` | Developer-Grade REST / GraphQL API Documentation | Produces clear endpoint specs with auth headers, request/response schemas, exact error-code tables, and copy-paste curl/SDK examples. |
| `faber-case-study` | Evidence-Backed Customer & Project Case Study | Structures real customer or project outcomes into a crisp Problem → Why Previous Fixes Failed → Solution → Verified Result story. |
| `faber-whitepaper` | Evidence-Backed Industry Brief & Whitepaper Structurer | Outlines and drafts rigorous, non-fluffy research briefs grounded in cited primary sources and honest trade-offs. |
| `faber-ux-microcopy` | Crisp UI Buttons, Empty States, Errors & Tooltips | Writes clear, human, action-oriented interface copy that prevents user mistakes and guides recovery cleanly. |
| `faber-plain-rewrite` | Jargon-Cutting Plain Language Rewriter | Rewrites dense legal, academic, corporate, or technical paragraphs into clear, accurate plain English without losing meaning. |
| `faber-press-rel` | Inverted-Pyramid Press Release & Media Fact Sheet | Drafts crisp, journalist-ready announcements with headline, dateline, verified facts, and zero hype adjectives. |
| `faber-faq-build` | Real-Objection FAQ & Help-Center Article Builder | Turns real support tickets and buyer objections into fast-scanning, answer-first FAQ entries and help docs. |
| `faber-style-guide` | Practical Brand Voice & Terminology Style Guide | Builds a compact, usable 2-page writing guide covering tone, capitalization, numbers, punctuation, and banned filler words. |
| `faber-proof-pass` | Multi-Pass Clarity, Consistency & Logic Editor | Edits your draft across 4 structured passes (logic/structure, clarity/cuts, consistency, grammar/mechanics) while preserving your voice. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-writing` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Writing task do you need?
1. `faber-tech-doc` — Diátaxis Technical Doc, Architecture & Runbook Writer
2. `faber-api-doc` — Developer-Grade REST / GraphQL API Documentation
3. `faber-case-study` — Evidence-Backed Customer & Project Case Study
4. `faber-whitepaper` — Evidence-Backed Industry Brief & Whitepaper Structurer
5. `faber-ux-microcopy` — Crisp UI Buttons, Empty States, Errors & Tooltips
6. `faber-plain-rewrite` — Jargon-Cutting Plain Language Rewriter
7. `faber-press-rel` — Inverted-Pyramid Press Release & Media Fact Sheet
8. `faber-faq-build` — Real-Objection FAQ & Help-Center Article Builder
9. `faber-style-guide` — Practical Brand Voice & Terminology Style Guide
10. `faber-proof-pass` — Multi-Pass Clarity, Consistency & Logic Editor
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
- `/faber-writing` — *"Help me choose the right Faber Writing skill. Ask me quick interactive questions first."*
- `/faber-tech-doc` — *"Run diátaxis technical doc, architecture & runbook writer with real verified baselines."*
- `/faber-proof-pass` — *"Walk me through multi-pass clarity, consistency & logic editor step by step."*
