---
name: faber-contrast
description: Checks foreground/background color pairs against WCAG AA/AAA ratios and suggests accessible alternatives. Use for color contrast, readable colors, hex pair checks.
---

# Faber Contrast
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Color pairs (hex/rgb, e.g. #888888 on #141413): ____
Element type: [ Normal text / Large text (≥18pt or 14pt bold) / UI border or icon ]
Theme: [ Dark / Light / Both ]
```

## Output
Compute exact **relative luminance & contrast ratio** (show math clearly; never eyeball hex codes!). Mark `Pass AA / Pass AAA / Fail` and suggest the **closest brand-matching passing hex** for every failing pair.

## Watch for
- AA needs 4.5:1 normal text, 3:1 large text (24px, or 18.66px bold) and UI parts; AAA text needs 7:1 and 4.5:1
- Do not round a failing ratio up
- Check hover, focus, disabled, and text over images

## Done when
Each pair has a ratio, verdict, and passing replacement.

## Optional apps
If connected, you may offer: design tool (read the colors). See `references/rules.md`.
