---
name: faber-aria
description: Reviews ARIA roles, states, and properties to remove redundant/broken ARIA and favor native semantic HTML. Use for ARIA roles and attributes, custom widgets.
---

# Faber ARIA
Read `references/rules.md`.

## First Rule of ARIA
Never use ARIA when a native HTML element works (`<div role="button">` → `<button>`).

## Check
- Remove redundant roles (`<nav role="navigation">`, `<button role="button">`).
- Verify dynamic state attributes actually toggle: `aria-expanded`, `aria-controls`, `aria-selected`, `aria-pressed`, `aria-invalid`.
- Ensure `aria-labelledby` / `aria-describedby` point to **existing unique IDs**.
- Catch missing accessible names on icon-only buttons (`aria-label`) and hidden decorative icons (`aria-hidden="true"`).

## Watch for
- `aria-hidden` on focusable content
- A role added without its expected keyboard behavior
- `aria-label` on a plain `div` or `span`

## Done when
Each ARIA attribute is kept, fixed, or removed with a reason.

## Optional apps
If connected, you may offer: repository (components). See `references/rules.md`.
