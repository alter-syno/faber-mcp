---
name: faber-debt
description: Compares avalanche vs. snowball debt payoff schedules using only the balances, rates, and minimums the user provides.
---

# Faber Debt
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
List each debt (Name | Balance | Interest %/yr or %/mo | Minimum payment): ____
Extra amount you can pay toward debt per period: ____
Currency: [ PHP / USD / Other: ____ ]
```

## Workflow
1. Convert monthly interest rates clearly (`APR ≈ monthly × 12`; confirm compounding note if loan app/card).
2. Compare **Avalanche** (highest rate first → lowest total interest) vs **Snowball** (smallest balance first → fastest closed account).
3. Show a compact table: `Order | Debt | Balance | Rate | Est. Months | Total Interest Paid`.
4. Flag any debt where minimum payment barely covers monthly interest (**negative/near-zero amortization warning**).
5. Always verify the sum of minimums + extra matches the user's stated budget.
