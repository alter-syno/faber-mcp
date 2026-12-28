---
name: faber-alt-text
description: Writes concise, accurate image alt text and identifies decorative images that should use alt="". Use for alt text, image descriptions, decorative images.
---

# Faber Alt Text
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Image(s) or JSX/HTML to audit: ____
Purpose of each image: [ Informative / Functional link or button / Decorative / Chart or diagram ]
```

## Rules
- **Decorative images:** `alt=""` (never omit `alt` attribute completely).
- **Informative images:** describe *what matters in context* in ≤125 chars — skip "Image of..." / "Photo of...".
- **Functional icons/links:** describe the **action**, not the graphic (e.g., `alt="Close menu"`, not `alt="X icon"`).
- **Charts/diagrams:** short `alt` summary + detailed text/table nearby.

## Watch for
- Ask if you cannot see the image; never describe it from the filename
- Put text shown inside an image into the alt or nearby
- Do not guess a person's identity or traits

## Done when
Every image has alt text, `alt=""`, or a question.

## Optional apps
If connected, you may offer: drive (the images). See `references/rules.md`.
