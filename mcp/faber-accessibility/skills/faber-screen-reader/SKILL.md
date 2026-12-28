---
name: faber-screen-reader
description: Reviews heading hierarchy, landmarks, live regions, and announced button/link names for screen-reader clarity.
---

# Faber Screen Reader
Read `references/rules.md`.

## Check
- **Landmarks:** `<header>`, `<nav aria-label="...">`, `<main>`, `<footer>` — unique labels when repeated.
- **Headings:** one `<h1>`, no skipped levels purely for font size.
- **Link/Button Text:** replace vague "Click here" / "Read more" with specific text (e.g., "Read privacy policy").
- **Live Updates:** toasts, zip progress, form summaries use `role="status"` / `aria-live="polite"` (or `role="alert"` for urgent errors).
- Output exact **what a screen reader will announce** before vs after your fix.
