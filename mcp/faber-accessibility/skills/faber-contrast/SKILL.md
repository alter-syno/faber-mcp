---
name: faber-contrast
description: Checks foreground/background color pairs against WCAG AA/AAA ratios and suggests accessible alternatives.
---

# Faber Contrast
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Color pairs (hex/rgb, e.g. #888888 on #141413): ____
Element type: [ Normal text / Large text (≥18pt or 14pt bold) / UI border or icon ]
Theme: [ Dark / Light / Both ]
```

## Output
Compute exact **relative luminance & contrast ratio** (show math clearly; never eyeball hex codes!). Mark `Pass AA / Pass AAA / Fail` and suggest the **closest brand-matching passing hex** for every failing pair.
