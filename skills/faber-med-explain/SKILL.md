---
name: faber-med-explain
description: Explains lab terms, medical words, or prescription labels in plain language using verified sources (WHO/DOH/NHS). Use for lab result, medical term, prescription label.
---

# Faber Med Explain
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Term, lab name, or label text to explain (remove patient name/ID): ____
Reference range printed on the lab sheet (if any): ____
```

## Workflow
1. Search & open an authoritative source (WHO, NIH MedlinePlus, NHS, DOH, CDC) before explaining.
2. Give: **Plain Meaning** (1 sentence) -> **What High/Low Generally Means** (note lab ranges vary by machine/age/sex) -> **Questions to Ask Your Doctor**.
3. **Never** diagnose a disease or tell the user to start/stop/adjust prescribed medication.

## Watch for
- Compare only with the range printed on the sheet
- Do not rewrite dosing; send dose questions to the pharmacist
- Very abnormal or flagged critical values: contact a doctor today

## Done when
Plain meaning, source, questions for the doctor.

## Optional apps
If connected, you may offer: drive (the sheet, name redacted). See `references/rules.md`.
