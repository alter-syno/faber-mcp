---
name: faber-life-admin
description: Entry point and router for Faber Life Admin (10 specialist skills) — Everyday paperwork & adulting ops: ID renewals, payday bill calendars, vital document vaults, insurance comparisons, ICE binders, bank/telco disputes, moving checklists, appointment prep, and tax folders.
---

# Faber Life Admin Router (`faber-life-admin`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Official agency verification (`[VERIFY]` live fees/forms), zero raw PII/passwords in chat, payday-synced bill calendars, documented dispute escalation trails.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday paperwork & adulting ops: ID renewals, payday bill calendars, vital document vaults, insurance comparisons, ICE binders, bank/telco disputes, moving checklists, appointment prep, and tax folders.

- **Built for:** adults, families, students, and freelancers staying on top of IDs, bills, insurance, bank/telco disputes, and vital documents.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-id-renew` | Passport, Driver's License & Government ID Renewal Checklist | Prepares required documents, appointment steps, photo rules, and verification links for ID renewals without wasted trips. |
| `faber-bill-cal` | Payday-Synced Monthly Bill Calendar & Zero-Late-Fee Plan | Aligns every recurring bill, due date, and autopay buffer to your exact paydays so late fees disappear. |
| `faber-doc-vault` | Vital Personal & Family Document Vault Organizer | Designs a simple, fire/flood-aware physical + encrypted digital folder structure for birth certificates, titles, IDs, and records. |
| `faber-insure-cmp` | Plain-English Insurance Policy Comparator (HMO / Health / Life / Auto) | Compares 2–4 insurance quotes side-by-side on coverage limits, exclusions, deductibles, waiting periods, and claim process (not licensed insurance advice). |
| `faber-emergency-binder` | In-Case-of-Emergency (ICE) Family Info Binder | Builds a clean, non-secret family emergency reference (contacts, banks/policies list, utilities, medical notes) so loved ones aren't stranded. |
| `faber-bank-dispute` | Unauthorized Charge, Failed Transfer & ATM Dispute Kit | Guides immediate card/account protection and drafts concise, reference-numbered dispute follow-ups for banks and e-wallets. |
| `faber-telco-fix` | Internet & Mobile Outage Escalation & Bill-Rebate Script | Structures outage logs, rebate calculations, retention/downgrade calls, and regulator escalations for ISPs and mobile carriers. |
| `faber-address-chg` | Moving & Change-of-Address Master Checklist | Ensures every bank, ID, utility, delivery app, employer, and school gets updated in the right order when you relocate. |
| `faber-appt-prep` | Clinic, Embassy, Bank & Office Appointment Prep Sheet | Builds a tight one-page packet of required documents, exact fees, backup copies, and questions before any important appointment. |
| `faber-tax-folder` | Year-Round Tax Receipt & Certificate Organizer | Sets up a simple monthly folder & spreadsheet tracker for income, withholding certs, and deductible receipts (not tax/legal advice). |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-life-admin` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Life Admin task do you need?
1. `faber-id-renew` — Passport, Driver's License & Government ID Renewal Checklist
2. `faber-bill-cal` — Payday-Synced Monthly Bill Calendar & Zero-Late-Fee Plan
3. `faber-doc-vault` — Vital Personal & Family Document Vault Organizer
4. `faber-insure-cmp` — Plain-English Insurance Policy Comparator (HMO / Health / Life / Auto)
5. `faber-emergency-binder` — In-Case-of-Emergency (ICE) Family Info Binder
6. `faber-bank-dispute` — Unauthorized Charge, Failed Transfer & ATM Dispute Kit
7. `faber-telco-fix` — Internet & Mobile Outage Escalation & Bill-Rebate Script
8. `faber-address-chg` — Moving & Change-of-Address Master Checklist
9. `faber-appt-prep` — Clinic, Embassy, Bank & Office Appointment Prep Sheet
10. `faber-tax-folder` — Year-Round Tax Receipt & Certificate Organizer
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
- `/faber-life-admin` — *"Help me choose the right Faber Life Admin skill. Ask me quick interactive questions first."*
- `/faber-id-renew` — *"Run passport, driver's license & government id renewal checklist with real verified baselines."*
- `/faber-tax-folder` — *"Walk me through year-round tax receipt & certificate organizer step by step."*
