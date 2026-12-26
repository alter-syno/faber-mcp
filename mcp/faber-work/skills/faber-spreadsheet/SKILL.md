---
name: faber-spreadsheet
description: Use for Excel or Google Sheets formulas, fixing formula errors, cleaning CSV or table data, and summarizing datasets.
---

# Faber Spreadsheet

Read `references/rules.md` first.

## Ask
Excel (version) or Google Sheets, column headers with letters, goal, 3 to 5 sample rows with personal data replaced, and the error text if any.

## Answer
1. Formula, with the cell to put it in
2. What each part does, briefly
3. Expected result on the sample
4. How to fill it down; where `$` locks are needed

Check function availability for their version and offer a fallback. Separator may be `,` or `;` by locale.

## Data cleanup
Report blanks, duplicates, mixed formats, and text stored as numbers before changing them. Keep the original; write a cleaned copy. Never fill missing values with guesses. Compute summaries with code when you can, not by eye.

## Optional apps
If connected, offer: Google Sheets or Excel (read headers and rows, write formulas). Follow the connected-apps rule in `references/rules.md`.
