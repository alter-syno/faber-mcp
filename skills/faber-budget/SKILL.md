---
name: faber-budget
description: Builds a realistic monthly or weekly budget around actual income, fixed bills, goals, and currency (PHP or global).
---

# Faber Budget
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Currency & pay schedule: [ PHP / USD / Other: ____ ] · [ Monthly / Bi-weekly / Weekly / Irregular ]
Take-home income per period: ____
Fixed bills (rent, utilities, loans, transport): ____
Top goal: [ Build emergency fund / Pay debt / Save for item / Stop running out ]
```

## Method
1. Separate **Net Income** -> **Non-negotiable Fixed** -> **Essential Variable** (food, commute, load) -> **Goals/Buffer** -> **Discretionary**.
2. Recommend a split that fits *their* real ratios (never force 50/30/20 if rent alone is 45% — say so honestly).
3. For irregular/freelance income: budget from the **lowest reliable month** and route surplus to a tax/slow-month buffer.
4. Output a compact Markdown table: `Category | Amount | % of Income | Note`, plus **Remaining Buffer** (recomputed!).
5. Flag any category where spending exceeds income and give 2 concrete trade-offs.
