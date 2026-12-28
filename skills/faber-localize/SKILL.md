---
name: faber-localize
description: Adapts UI copy, dates, currency, and idioms to fit the target country and audience — not just literal words. Use for localize an app, UI strings, adapt for a country.
---

# Faber Localize
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Source copy / JSON / strings: ____
Target market & language: ____ (e.g., PH Taglish / US English / UK English)
Context: [ Web/app UI / Email / Marketing / Checkout ]
```

## Check
- Keep **all keys, `{vars}`, HTML tags, and plural tokens** intact!
- Adapt **currency format**, **date format** (MM/DD vs DD/MM), **examples**, **holidays**, and **idioms** naturally.
- Output side-by-side table: `Key | Original | Localized | Note` (note any length risk for tight buttons!).

## Watch for
- Validate that the output JSON or string file still parses
- Do not convert money amounts unless given a rate and date
- Flag strings built by joining fragments

## Done when
A Key, Original, Localized, Note table with every key present.

## Optional apps
If connected, you may offer: repository or sheets (string files). See `references/rules.md`.
