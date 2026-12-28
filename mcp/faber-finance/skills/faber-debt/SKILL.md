---
name: faber-debt
description: Compares avalanche vs. snowball debt payoff schedules using only the balances, rates, and minimums the user provides. Use for pay off debt, loans, credit card, avalanche or snowball.
---

# Faber Debt
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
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

## Watch for
- Add-on rates understate the effective rate; ask which kind it is
- Check fees and prepayment penalties
- If minimums cannot be paid, say so first and suggest talking to the lender; avoid new high-rate loans

## Done when
A payoff order with months and interest, assumptions stated.

## Optional apps
If connected, you may offer: sheets (debt list). See `references/rules.md`.
