---
name: faber-cashflow
description: Builds a simple 4-to-12-week cashflow tracker separating receivables, payables, and buffer runway. Use for cashflow, runway, will I have enough cash.
---

# Faber Cashflow
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Starting cash on hand: ____
Horizon: [ 4 weeks / 8 weeks / 12 weeks ]
Expected incoming payments (Source | Amount | Expected Date | Certain/Pending): ____
Fixed outgoing bills (Item | Amount | Due Date): ____
```

## Workflow
1. Compute week-by-week: `Opening + Confirmed Inflows - Outflows = Closing`. Keep **Pending/Unconfirmed** inflows in a separate column so the user never spends money that hasn't arrived.
2. Flag **negative-balance or thin-buffer weeks** clearly at the top.
3. Show **Cash Runway** (weeks covered at current burn if zero new inflows arrive).
4. Recommend exact timing shifts (invoice earlier, split milestone billing, negotiate due date) tied to the flagged weeks.

## Watch for
- Each closing balance opens the next week
- Runway uses current cash and average outflow; state the average

## Done when
A weekly table with the first shortfall week flagged.

## Optional apps
If connected, you may offer: sheets or calendar (due dates). See `references/rules.md`.
