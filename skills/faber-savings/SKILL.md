---
name: faber-savings
description: Creates an emergency-fund or goal savings plan with realistic timelines and milestone checkpoints.
---

# Faber Savings
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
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
