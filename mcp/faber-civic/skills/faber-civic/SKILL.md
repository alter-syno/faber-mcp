---
name: faber-civic
description: Entry point and router for Faber Civic (10 specialist skills) — Local community & org governance: plain bylaws, Robert's Rules, factual petitions, budget audits, calm town halls, FOI/public-records requests, fair elections, co-op starters, disaster drills, and neighbor safety.
---

# Faber Civic Router (`faber-civic`)

> **Category:** Community · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Robert's Rules of Order (RONR) basics, democratic quorum & transparent accounting principles, non-legal plain-language civic checklists (`[VERIFY]` local ordinances).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Local community & org governance: plain bylaws, Robert's Rules, factual petitions, budget audits, calm town halls, FOI/public-records requests, fair elections, co-op starters, disaster drills, and neighbor safety.

- **Built for:** neighborhood residents, HOA boards, barangay/community organizers, student councils, and local co-op members running fair, transparent local governance.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-bylaws-plain` | Plain-English HOA, Co-Op & Org Bylaws Translator | Turns dense association bylaws or student-org constitutions into clear tables of rights, voting thresholds, quorum rules, and gaps. |
| `faber-roberts-rules` | Orderly Assembly & Robert's Rules Quick Cheat Sheet | Gives chairs and members a practical 1-page parliamentary guide for motions, seconds, amendments, points of order, and voting. |
| `faber-petition-draft` | Clear, Factual Community Petition & Request Letter | Writes persuasive, evidence-backed neighborhood or campus petitions with a single concrete ask and clean signature/delivery plan. |
| `faber-public-budget` | Community, HOA & Org Budget Reader & Red-Flag Auditor | Audits association or local budgets for unexplained line items, reserve-fund gaps, missing competitive bids, and cashflow risks. |
| `faber-townhall-plan` | Calm, Time-Boxed Community Town Hall Facilitator Plan | Structures a 60–90 minute neighborhood or org town hall with ground rules, timed speaker queues, Q&A parking lots, and visible decisions. |
| `faber-foi-request` | Clean Public-Records / Freedom-of-Information Request | Drafts narrow, specific, legally respectful public-records requests with clear scope, date ranges, and digital-format preferences. |
| `faber-election-fair` | Transparent Org, Club & HOA Election Checklist | Designs tamper-resistant nominations, voter-roll verification, secret ballots, proxy limits, and open vote tallying. |
| `faber-coop-start` | Local Cooperative & Community Association Starter Roadmap | Outlines member alignment, feasibility math, governance roles, and official registration checkpoints (not legal advice). |
| `faber-disaster-drill` | Neighborhood & Condo Floor Disaster & Evacuation Drill | Builds a simple floor/block emergency plan: assembly point, buddy pairs for seniors/PWDs, offline comms, and a 20-minute drill. |
| `faber-neighbor-watch` | Practical, Non-Vigilante Street & Building Safety Plan | Coordinates lighting audits, verified-alert group rules, package/delivery safety, and official police/barangay contact trees. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-civic` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Civic task do you need?
1. `faber-bylaws-plain` — Plain-English HOA, Co-Op & Org Bylaws Translator
2. `faber-roberts-rules` — Orderly Assembly & Robert's Rules Quick Cheat Sheet
3. `faber-petition-draft` — Clear, Factual Community Petition & Request Letter
4. `faber-public-budget` — Community, HOA & Org Budget Reader & Red-Flag Auditor
5. `faber-townhall-plan` — Calm, Time-Boxed Community Town Hall Facilitator Plan
6. `faber-foi-request` — Clean Public-Records / Freedom-of-Information Request
7. `faber-election-fair` — Transparent Org, Club & HOA Election Checklist
8. `faber-coop-start` — Local Cooperative & Community Association Starter Roadmap
9. `faber-disaster-drill` — Neighborhood & Condo Floor Disaster & Evacuation Drill
10. `faber-neighbor-watch` — Practical, Non-Vigilante Street & Building Safety Plan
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
- `/faber-civic` — *"Help me choose the right Faber Civic skill. Ask me quick interactive questions first."*
- `/faber-bylaws-plain` — *"Run plain-english hoa, co-op & org bylaws translator with real verified baselines."*
- `/faber-neighbor-watch` — *"Walk me through practical, non-vigilante street & building safety plan step by step."*
