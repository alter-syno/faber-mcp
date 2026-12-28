---
name: faber-form-a11y
description: Audits form labels, required indicators, inline errors, autocomplete attributes, and error-announcement wiring.
---

# Faber Form A11y
Read `references/rules.md`.

## Check
- Every input has a visible `<label htmlFor="id">` — placeholders are **never** substitutes for labels.
- Group related radios/checkboxes in `<fieldset><legend>...</legend></fieldset>`.
- Wire inline errors with `aria-invalid="true"` and `aria-describedby="err-id"`.
- Set proper `type`, `inputMode`, and `autocomplete` (`email`, `tel`, `given-name`, etc.).
- Preserve user input on error and move focus to the first invalid field or error summary.
