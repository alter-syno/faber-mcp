---
name: faber-accessibility
description: Router for Faber Accessibility — picks the right WCAG audit, contrast, keyboard, ARIA, form, or caption skill.
---

# Faber Accessibility (Router)

Read `references/rules.md` first. Pick one skill and hand over:

| Task | Skill |
| :--- | :--- |
| Runs a full accessibility checklist across semantic HTML, ARIA, focus states, keyboard flow, contrast, and tap targets | `faber-a11y` |
| Checks foreground/background color pairs against WCAG AA/AAA ratios and suggests accessible alternatives | `faber-contrast` |
| Audits Tab order, focus traps, Escape dismissal, skip links, and keyboard-only usability in menus and modals | `faber-keyboard-nav` |
| Reviews ARIA roles, states, and properties to remove redundant/broken ARIA and favor native semantic HTML | `faber-aria` |
| Reviews heading hierarchy, landmarks, live regions, and announced button/link names for screen-reader clarity | `faber-screen-reader` |
| Writes concise, accurate image alt text and identifies decorative images that should use alt="" | `faber-alt-text` |
| Checks video captions, transcripts, and audio descriptions for accuracy, readability, and speaker labels | `faber-captions-a11y` |
| Audits form labels, required indicators, inline errors, autocomplete attributes, and error-announcement wiring | `faber-form-a11y` |
| Reviews font sizes, line height, line length, spacing, and reduced-motion support for comfortable reading | `faber-readable-ui` |

## Step 1 — Ask First (STOP AND WAIT)
If the task is unclear, ask using short choices + a fill-in line before proceeding:
```text
What do you need help with?: ____
Preferred language / tone: [ English / Filipino / Taglish ]
```
