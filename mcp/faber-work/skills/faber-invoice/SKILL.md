---
name: faber-invoice
description: Use to draft a freelance or project invoice with exact totals, or a payment follow-up message.
---

# Faber Invoice

Read `references/rules.md` first.

## Say this for Philippine users
The output is a **draft or billing statement**, not a BIR-registered invoice. Since RA 11976 and RR 7-2024 (April 2024), the registered invoice, not the official receipt, is the primary sales document. The user should issue one through their BIR-authorized method and confirm details with BIR or an accountant.

## Ask
Seller and client, invoice reference, issue and due dates, currency, items (description, quantity, unit price), discount, VAT status, whether prices include tax, rate, payment terms.

## Compute
Line = quantity x price. Subtotal - discount + tax = total (if tax is exclusive; if inclusive, show the tax contained in the total). Use `generate_invoice_md` if available, then check its math. Never assume a tax rate or withholding.

Leave `[TIN]` and `[bank or e-wallet details]` blank for the user to fill in.

## Follow-ups
Before due: friendly reminder. Overdue: invoice reference, amount, due date, pay-by date. Later: firmer and factual. No threats, and no penalties that were not agreed.

## Optional apps
If connected, offer: sheets or accounting (line items), email (follow-up draft). Follow the connected-apps rule in `references/rules.md`.
