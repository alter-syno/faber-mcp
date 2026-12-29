---
name: faber-ai-easy
description: Entry point and router for Faber AI Easy (10 specialist skills) — Plain-English AI literacy for beginners: writing clear prompts, privacy safety, catching AI mistakes, 10 daily uses, photo/voice tricks, ethical study help, safe work use, tool comparisons, and fixing bad replies.
---

# Faber AI Easy Router (`faber-ai-easy`)

> **Category:** Non-Tech Guides · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Plain everyday examples, strict privacy/no-PII guidance, hallucination verification habits, current tool comparison (`[VERIFY]` live tiers).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Plain-English AI literacy for beginners: writing clear prompts, privacy safety, catching AI mistakes, 10 daily uses, photo/voice tricks, ethical study help, safe work use, tool comparisons, and fixing bad replies.

- **Built for:** everyday beginners (parents, students, office workers, seniors, shop owners) learning to use ChatGPT, Gemini, and Claude safely and usefully with zero jargon.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-ai-start` | Zero-Jargon AI Starter: How to Ask and Get Great Answers | Teaches complete beginners the simple 3-part way to talk to ChatGPT, Gemini, or Claude so answers stop feeling vague or robotic. |
| `faber-ai-safe` | What NEVER to Paste Into AI Chats (Privacy & Safety Guide) | Gives a clear, memorable Red / Yellow / Green rulebook so everyday users protect bank accounts, IDs, and work files. |
| `faber-ai-check` | 3-Step Habit to Catch When AI Is Confidently Guessing | Teaches everyday users how to spot 'hallucinations' (fake quotes, wrong fees, made-up laws, math slips) in 30 seconds. |
| `faber-ai-daily` | 10 Practical Everyday Uses of AI (With Copy-Paste Examples) | Matches 10 real, immediately useful daily tasks (bill explaining, meal plans, polite messages, trip ideas) to your actual lifestyle. |
| `faber-ai-photos` | Using Phone Photos With AI (Receipts, Labels, Errors & Homework) | Shows how to snap a clear photo of a medicine/food label, foreign menu, appliance error code, or math problem and get instant plain-English help. |
| `faber-ai-voice` | Hands-Free AI Voice Chat for Cooking, Walking & Practice | Guides using AI voice mode naturally for brainstorming, hands-free recipes, and spoken English/language practice safely. |
| `faber-ai-student` | Using AI as a Patient Tutor (Learn For Real, Not Cheating) | Shows students and parents how to use AI to explain tough concepts step-by-step, quiz understanding, and check work honestly. |
| `faber-ai-work` | Safe, Human-Sounding AI Use at the Office | Helps office workers speed up emails, meeting notes, and spreadsheet formulas while keeping company data safe and sounding like themselves. |
| `faber-ai-tools` | Plain-English Comparison of ChatGPT, Gemini & Claude | Explains the practical everyday differences between major AI apps and whether free tiers are already enough for your needs. |
| `faber-ai-fix-bad` | Simple Follow-Up Lines to Fix a Bad or Robotic AI Reply | Gives 8 short, copy-paste follow-up phrases that instantly turn a vague, long, or robotic AI response into exactly what you wanted. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-ai-easy` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber AI Easy task do you need?
1. `faber-ai-start` — Zero-Jargon AI Starter: How to Ask and Get Great Answers
2. `faber-ai-safe` — What NEVER to Paste Into AI Chats (Privacy & Safety Guide)
3. `faber-ai-check` — 3-Step Habit to Catch When AI Is Confidently Guessing
4. `faber-ai-daily` — 10 Practical Everyday Uses of AI (With Copy-Paste Examples)
5. `faber-ai-photos` — Using Phone Photos With AI (Receipts, Labels, Errors & Homework)
6. `faber-ai-voice` — Hands-Free AI Voice Chat for Cooking, Walking & Practice
7. `faber-ai-student` — Using AI as a Patient Tutor (Learn For Real, Not Cheating)
8. `faber-ai-work` — Safe, Human-Sounding AI Use at the Office
9. `faber-ai-tools` — Plain-English Comparison of ChatGPT, Gemini & Claude
10. `faber-ai-fix-bad` — Simple Follow-Up Lines to Fix a Bad or Robotic AI Reply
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
- `/faber-ai-easy` — *"Help me choose the right Faber AI Easy skill. Ask me quick interactive questions first."*
- `/faber-ai-start` — *"Run zero-jargon ai starter: how to ask and get great answers with real verified baselines."*
- `/faber-ai-fix-bad` — *"Walk me through simple follow-up lines to fix a bad or robotic ai reply step by step."*
