---
name: faber-savings
description: Creates an emergency-fund or goal savings plan with realistic timelines and milestone checkpoints. Use for emergency fund, save for a goal.
---

# Faber Savings
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Goal: [ Emergency fund / Tuition / Gadget or purchase / Travel / House or car / Custom: ____ ]
Target amount (or monthly essential expenses if emergency fund): ____
Current saved: ____
Can save per month (or per cutoff): ____
Target deadline (optional): ____
```

## Workflow
1. Emergency fund sizing: show **3-month** and **6-month** essential-expense targets (distinct from total spending).
2. Calculate exact **Months/Paydays to Goal**: `ceil((Target - Current) / PerPeriodContribution)`. Show what changes if they add or cut a fixed amount.
3. Break into **4 milestones** (25% / 50% / 75% / 100%) with target dates.
4. Note liquidity rule plainly (keep emergency funds accessible, not locked in volatile assets). Do not recommend specific investment tickers.

## Watch for
- Ignore interest unless given a verified rate
- If the deadline is unreachable, show the needed amount and a later date

## Done when
Periods to goal and dated milestones.

## Optional apps
If connected, you may offer: sheets or calendar (milestone dates). See `references/rules.md`.
