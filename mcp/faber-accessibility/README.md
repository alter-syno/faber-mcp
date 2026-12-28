<p align="center">
  <img src="./icons/logo.svg" alt="Faber Accessibility logo" width="56" height="56" />
</p>

# Faber Accessibility

WCAG-aligned accessibility audits for contrast, keyboard nav, ARIA, screen readers, alt text, forms, and captions (10 skills).

> **Note:** Verify final compliance with real screen readers, keyboard testing, and automated audits (e.g. axe/Lighthouse).

## Included Skills (10)

| Skill | Description |
| :--- | :--- |
| `/faber-accessibility` | Router for Faber Accessibility — picks the right WCAG audit, contrast, keyboard, ARIA, form, or caption skill. |
| `/faber-a11y` | Runs a full accessibility checklist across semantic HTML, ARIA, focus states, keyboard flow, contrast, and tap targets. |
| `/faber-contrast` | Checks foreground/background color pairs against WCAG AA/AAA ratios and suggests accessible alternatives. |
| `/faber-keyboard-nav` | Audits Tab order, focus traps, Escape dismissal, skip links, and keyboard-only usability in menus and modals. |
| `/faber-aria` | Reviews ARIA roles, states, and properties to remove redundant/broken ARIA and favor native semantic HTML. |
| `/faber-screen-reader` | Reviews heading hierarchy, landmarks, live regions, and announced button/link names for screen-reader clarity. |
| `/faber-alt-text` | Writes concise, accurate image alt text and identifies decorative images that should use alt="". |
| `/faber-captions-a11y` | Checks video captions, transcripts, and audio descriptions for accuracy, readability, and speaker labels. |
| `/faber-form-a11y` | Audits form labels, required indicators, inline errors, autocomplete attributes, and error-announcement wiring. |
| `/faber-readable-ui` | Reviews font sizes, line height, line length, spacing, and reduced-motion support for comfortable reading. |
