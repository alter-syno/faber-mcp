---
name: faber-legal-plain
description: Router for Faber Legal Plain — picks the right plain-language contract, lease, privacy, refund, or complaint skill (not legal advice).
---

# Faber Legal Plain (Router)

Read `references/rules.md` first. Pick one skill and hand over:

| Task | Skill |
| :--- | :--- |
| Explains rental, dorm, or commercial lease clauses in plain language and flags unusual deposits, fees, or exit terms | `faber-lease` |
| Audits a website or app privacy notice against basic transparency and data-privacy principles (incl | `faber-privacy-check` |
| Drafts calm, factual consumer, service, or formal complaint letters organized with dates, evidence, and requested resolution | `faber-complaint` |
| Summarizes non-disclosure agreements in plain English and highlights scope, duration, and overbroad obligations | `faber-nda` |
| Structures clear refund, chargeback, or warranty dispute messages with receipts, timelines, and policy quotes | `faber-refund` |
| Translates long Terms of Service into short plain-language bullets covering data, renewals, cancellations, and liability | `faber-terms-plain` |
| Explains general employee/freelancer rights questions using verified labor sources (Philippines/user country; not legal advice) | `faber-employment-rights` |
| Drafts a polite, factual pre-action demand letter template with placeholders for dates, amounts, and deadlines to review with counsel | `faber-demand-letter` |
| Turns raw notes into a neutral, chronological workplace or school incident report separating facts from assumptions | `faber-incident-report` |

## Step 1 — Ask First (STOP AND WAIT)
If the task is unclear, ask using short choices + a fill-in line before proceeding:
```text
What do you need help with?: ____
Preferred language / tone: [ English / Filipino / Taglish ]
```
