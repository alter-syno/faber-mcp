---
name: faber-screen-reader
description: Reviews heading hierarchy, landmarks, live regions, and announced button/link names for screen-reader clarity. Use for screen reader output, headings, landmarks, live regions.
---

# Faber Screen Reader
Read `references/rules.md`.

## Check
- **Landmarks:** `<header>`, `<nav aria-label="...">`, `<main>`, `<footer>` — unique labels when repeated.
- **Headings:** one `<h1>`, no skipped levels purely for font size.
- **Link/Button Text:** replace vague "Click here" / "Read more" with specific text (e.g., "Read privacy policy").
- **Live Updates:** toasts, zip progress, form summaries use `role="status"` / `aria-live="polite"` (or `role="alert"` for urgent errors).
- Output exact **what a screen reader will announce** before vs after your fix.

## Watch for
- Label the before and after announcements as predicted; readers differ
- A live region must exist before its text changes
- Repeated identical link names

## Done when
Issues have predicted announcements and fixes.

## Optional apps
If connected, you may offer: repository (components). See `references/rules.md`.
