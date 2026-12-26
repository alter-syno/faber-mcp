---
name: faber-work
description: Entry point for workplace tasks when the right skill is unclear (government documents, resume, email, meetings, reports, SOPs, interviews, spreadsheets, slides, contracts, invoices, schedules). Routes to the matching faber skill.
---

# Faber Work: router

Pick one skill and hand over. Do not do the task here.

| The user needs | Skill | Modes |
|---|---|---|
| Government memo, order, transmittal, indorsement, resolution | `faber-gov` | Local, Chat |
| Resume, CV, cover letter | `faber-resume` | Chat |
| Email or reply | `faber-email-work` | Chat |
| Agenda, minutes, action items | `faber-meeting` | Local, Chat |
| Status, monthly, executive report, proposal | `faber-report` | Local, Chat |
| SOP, checklist, onboarding, wiki | `faber-sop` | Local, Chat |
| Mock interview, STAR stories | `faber-interview` | Chat |
| Formulas, data cleanup, summaries | `faber-spreadsheet` | Local, Chat |
| Slides and speaker notes | `faber-present` | Local, Chat |
| Contract, NDA, job offer review | `faber-contract` | Chat |
| Invoice, payment follow-up | `faber-invoice` | Chat |
| Priorities, daily or weekly plan | `faber-schedule` | Chat |

Ties: a government office's own document goes to `faber-gov`, even if it is a report. A payment reminder goes to `faber-invoice`.

If unclear, ask: "What do you need to finish?" If the chosen skill is not installed, say so and help using `references/rules.md`.

Read `references/rules.md` before any work.
