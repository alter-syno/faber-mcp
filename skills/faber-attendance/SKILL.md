---
name: faber-attendance
description: Use to turn a class list (pasted text, CSV, or Excel) into a dated attendance sheet with Present, Absent, Late, and Excused marks and totals.
---

# Faber Attendance

Read `references/rules.md` first.

## Ask (only what is missing)
Class list, date, subject and section, teacher name, and marks.

## Marks
- Codes: P present, A absent, L late, E excused.
- Never assume a mark. A shortcut is fine when the teacher states it: "all present except Cruz (absent) and Reyes (late)". Read the exceptions back.
- A name that matches no one or several students: ask.
- Unmarked students stay blank and are listed.

## Output
Use `format_attendance` if available.

Header: school (if given), section, subject, date, teacher.

| No. | Student | Status | Remarks |
|---|---|---|---|

Footer: counts of P, A, L, E, and unmarked (they must sum to class size), and a signature line.

Attendance rate default, labeled `DEFAULT`: (P + L) / class size, excused counted as not present. Confirm with the teacher.

This is a working sheet. It does not replace official school forms such as SF2.

## Optional apps
If connected, offer: sheets or drive (class list, save the sheet). Follow the connected-apps rule in `references/rules.md`.
