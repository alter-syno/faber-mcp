---
name: faber-expense
description: Cleans pasted expenses, GCash, or bank CSV entries into categorized monthly summaries with exact recomputed totals. Use for track expenses, GCash or bank CSV, where did my money go.
---

# Faber Expense
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Paste raw list/CSV (remove account numbers/names first): ____
Currency: [ PHP / USD / Other: ____ ]
Categories wanted: [ Default (Food, Bills, Transport, Subs, Shopping, Other) / Custom: ____ ]
```

## Workflow
1. Strip noise (reference numbers, timestamps if unneeded, duplicate pending rows — **list any dropped duplicates** so the user can check).
2. Normalize each row: `Date | Merchant/Item | Category | Amount | Flag`. Flag unusual spikes, recurring subscriptions, or unclear items as `[CONFIRM CATEGORY]`.
3. Recompute **Total**, **Subtotal per Category**, **% Share**, and **Top 5 Merchants** — double-check every sum equals the raw grand total.
4. Never invent missing dates or amounts; put `[MISSING]`.
5. Offer 1–2 observations grounded *only* in their numbers (e.g., "Subscriptions total ₱1,490/mo — 14% of listed spend").

## Watch for
- Transfers between own accounts are not spending
- Show refunds as negatives
- Keep possible duplicates until the user confirms

## Done when
Category totals reconcile to the listed rows.

## Optional apps
If connected, you may offer: sheets or drive (CSV). See `references/rules.md`.
