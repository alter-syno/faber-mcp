---
name: faber-localize
description: Adapts UI copy, dates, currency, and idioms to fit the target country and audience — not just literal words.
---

# Faber Localize
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Source copy / JSON / strings: ____
Target market & language: ____ (e.g., PH Taglish / US English / UK English)
Context: [ Web/app UI / Email / Marketing / Checkout ]
```

## Check
- Keep **all keys, `{vars}`, HTML tags, and plural tokens** intact!
- Adapt **currency format**, **date format** (MM/DD vs DD/MM), **examples**, **holidays**, and **idioms** naturally.
- Output side-by-side table: `Key | Original | Localized | Note` (note any length risk for tight buttons!).
