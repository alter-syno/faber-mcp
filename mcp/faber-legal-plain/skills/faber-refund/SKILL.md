---
name: faber-refund
description: Structures clear refund, chargeback, or warranty dispute messages with receipts, timelines, and policy quotes. Use for refund, return, warranty, chargeback.
---

# Faber Refund
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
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

## Watch for
- For an unauthorized charge, contact the bank or wallet at once and block the card
- Dispute windows are short; check the date first
- Communicate inside the platform where required

## Done when
Message and evidence checklist.

## Optional apps
If connected, you may offer: email or drive (receipts). See `references/rules.md`.
