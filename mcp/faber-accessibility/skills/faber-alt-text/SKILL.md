---
name: faber-alt-text
description: Writes concise, accurate image alt text and identifies decorative images that should use alt="".
---

# Faber Alt Text
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Image(s) or JSX/HTML to audit: ____
Purpose of each image: [ Informative / Functional link or button / Decorative / Chart or diagram ]
```

## Rules
- **Decorative images:** `alt=""` (never omit `alt` attribute completely).
- **Informative images:** describe *what matters in context* in ≤125 chars — skip "Image of..." / "Photo of...".
- **Functional icons/links:** describe the **action**, not the graphic (e.g., `alt="Close menu"`, not `alt="X icon"`).
- **Charts/diagrams:** short `alt` summary + detailed text/table nearby.
