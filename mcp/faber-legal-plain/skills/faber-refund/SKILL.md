---
name: faber-refund
description: Structures clear refund, chargeback, or warranty dispute messages with receipts, timelines, and policy quotes.
---

# Faber Refund
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Platform / store: [ Shopee / Lazada / Direct shop / SaaS / Bank card / Airline ]
Order #, purchase date, amount paid: ____
Problem (not delivered / defective / wrong item / double charged / unauthorized): ____
Store's reply so far (if any): ____
```

## Output
1. **Short Evidence Checklist:** exact screenshots/receipts to prepare before submitting.
2. **Escalation Message** (concise, factual, quoting the seller's own policy or platform deadline — leave `[QUOTE POLICY LINE]` if not provided).
3. Remind user never to post full card numbers or OTPs in disputes.
