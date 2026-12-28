---
name: faber-receipt-clean
description: Normalizes messy receipt text or order lists into clean tables (date, merchant, item, category, amount, notes). Use for clean up receipts, OCR text to table.
---

# Faber Receipt Clean
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Paste raw receipt OCR/text or order lines (mask card digits/addresses): ____
Output format: [ Markdown table / CSV / Google Sheets paste ]
Track VAT or tax separately?: [ Yes / No ]
```

## Workflow
1. Extract verbatim: `Date | Merchant | Item/Qty | Subtotal | Tax/Fee | Total | Category | Notes`.
2. Verify `Subtotal + Tax/Fee - Discount === Line Total`; flag mismatches `[MATH MISMATCH]` instead of silently fixing them.
3. Mark blurry/missing OCR fields `[UNREADABLE]` — never guess digits.
4. Provide grand total + per-category sums at the bottom.

## Watch for
- Do not add tax already included in the price
- Keep the original line text when unsure

## Done when
A clean table with mismatches and unreadable fields flagged.

## Optional apps
If connected, you may offer: drive or sheets (receipts). See `references/rules.md`.
