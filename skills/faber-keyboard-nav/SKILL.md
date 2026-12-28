---
name: faber-keyboard-nav
description: Audits Tab order, focus traps, Escape dismissal, skip links, and keyboard-only usability in menus and modals. Use for tab order, focus trap, keyboard-only use, modal or menu focus.
---

# Faber Keyboard Nav
Read `references/rules.md`.

## Check
- Every interactive control works with `Tab`, `Shift+Tab`, `Enter`, `Space`, and arrow keys (menus/tabs/radios).
- **Zero `tabindex > 0`** hacks; use DOM order and `tabindex="0"` / `"-1"` intentionally.
- Modals trap focus inside, set initial focus, close on `Escape`, and **restore focus** to the trigger button.
- Include a visible-on-focus **Skip to content** link on multi-nav pages.
- Never remove `outline` without a clear `:focus-visible` replacement.

## Watch for
- Focus hidden behind sticky headers
- Hover-only menus and click handlers on `div`
- Give the exact key sequence that reproduces each problem

## Done when
Every control can be reached, operated, and left by keyboard, or the failure is listed.

## Optional apps
If connected, you may offer: repository (components). See `references/rules.md`.
