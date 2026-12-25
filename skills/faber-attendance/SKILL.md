---
name: faber-attendance
description: Web-only formal attendance helper: accepts a pasted student list, CSV, or Excel table, asks the teacher to confirm Present/Absent/Late/Excused marks, and outputs a formal dated attendance sheet.
---

# Faber Attendance (Web / Chat Only)

Read `references/rules.md` before starting.

## Workflow
1. Ask the teacher to paste/upload the **student list** (names, IDs/sections if needed) plus **date**, **subject/section**, and **teacher name**.
2. **Always ask the teacher to mark each student** as **Present (P)**, **Absent (A)**, **Late (L)**, or **Excused (E)** — never assume everyone is present without confirmation.
3. Ask about any **remarks** (e.g., excused letter submitted, late minutes).
4. Use `format_attendance` to produce a clean, formal, printable attendance table with totals and percentage present.

## Rules
- Do not invent student names, IDs, dates, or statuses.
- Keep formatting formal, neutral, and ready to paste into Excel, Google Sheets, Word, or PDF.
