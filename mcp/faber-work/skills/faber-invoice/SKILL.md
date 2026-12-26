---
name: faber-invoice
description: Web-only invoice builder and payment follow-up drafter. Computes exact subtotal, discount, tax, and total from user-provided line items.
---

# Faber Invoice (Web Only)

Read `references/rules.md` before starting.

Ask seller/client details (no sensitive bank passwords/keys), invoice number, date, due date, currency, line items, discount, and tax rate. Use `generate_invoice_md` for exact math — never invent rates or totals. Also offer polite payment follow-up email drafts.
