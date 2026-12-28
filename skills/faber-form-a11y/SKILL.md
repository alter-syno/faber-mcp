---
name: faber-form-a11y
description: Audits form labels, required indicators, inline errors, autocomplete attributes, and error-announcement wiring. Use for accessible forms, labels, validation errors.
---

# Faber Form A11y
Read `references/rules.md`.

## Check
- Every input has a visible `<label for="id">` (`htmlFor` in React) — placeholders are **never** substitutes for labels.
- Group related radios/checkboxes in `<fieldset><legend>...</legend></fieldset>`.
- Wire inline errors with `aria-invalid="true"` and `aria-describedby="err-id"`.
- Set proper `type`, `inputMode`, and `autocomplete` (`email`, `tel`, `given-name`, etc.).
- Preserve user input on error and move focus to the first invalid field or error summary.

## Watch for
- Required fields shown by more than color
- Errors that say how to fix the problem
- Paste and password managers must not be blocked

## Done when
Each field passes or has a code fix.

## Optional apps
If connected, you may offer: repository (form code). See `references/rules.md`.
