---
name: faber-accessibility
description: Router for Faber Accessibility — picks the right WCAG audit, contrast, keyboard, ARIA, form, or caption skill. Use when the request is in this area but the specific task is unclear.
---

# Faber Accessibility: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

| The user asks about | Skill |
|---|---|
| full accessibility audit, WCAG check, 'is my page accessible' | `faber-a11y` |
| color contrast, readable colors, hex pair checks | `faber-contrast` |
| tab order, focus trap, keyboard-only use, modal or menu focus | `faber-keyboard-nav` |
| ARIA roles and attributes, custom widgets | `faber-aria` |
| screen reader output, headings, landmarks, live regions | `faber-screen-reader` |
| alt text, image descriptions, decorative images | `faber-alt-text` |
| captions, subtitles, transcripts, audio description | `faber-captions-a11y` |
| accessible forms, labels, validation errors | `faber-form-a11y` |
| font size, spacing, readability, reduced motion | `faber-readable-ui` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
