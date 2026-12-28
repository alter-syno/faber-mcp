---
name: faber-finance
description: Router for Faber Finance — picks the right money, budgeting, expense, pricing, cashflow, or PH tax-basics skill. Use when the request is in this area but the specific task is unclear.
---

# Faber Finance: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

| The user asks about | Skill |
|---|---|
| budget, salary planning, running out of money | `faber-budget` |
| BIR, 8% tax, freelancer tax, ITR, Form 2316 | `faber-tax-ph` |
| track expenses, GCash or bank CSV, where did my money go | `faber-expense` |
| how much to charge, rate, quote, markup | `faber-pricing` |
| emergency fund, save for a goal | `faber-savings` |
| pay off debt, loans, credit card, avalanche or snowball | `faber-debt` |
| business plan, small business, break-even | `faber-biz-plan` |
| cashflow, runway, will I have enough cash | `faber-cashflow` |
| clean up receipts, OCR text to table | `faber-receipt-clean` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
