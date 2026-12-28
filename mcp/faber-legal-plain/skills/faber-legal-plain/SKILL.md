---
name: faber-legal-plain
description: Router for Faber Legal Plain — picks the right plain-language contract, lease, privacy, refund, or complaint skill (not legal advice). Use when the request is in this area but the specific task is unclear.
---

# Faber Legal Plain: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

If there is a deadline or official notice, say so before routing.

| The user asks about | Skill |
|---|---|
| rental or lease contract, deposit, landlord | `faber-lease` |
| privacy policy review, Data Privacy Act, GDPR | `faber-privacy-check` |
| complaint letter, report a company | `faber-complaint` |
| NDA, confidentiality agreement | `faber-nda` |
| refund, return, warranty, chargeback | `faber-refund` |
| terms of service, what am I agreeing to | `faber-terms-plain` |
| labor rights, final pay, 13th month, overtime, termination | `faber-employment-rights` |
| demand letter, collect unpaid money | `faber-demand-letter` |
| incident report, what happened | `faber-incident-report` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
