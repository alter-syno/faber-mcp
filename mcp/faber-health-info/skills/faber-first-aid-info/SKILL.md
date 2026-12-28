---
name: faber-first-aid-info
description: Summarizes verified basic first-aid steps from official sources (Red Cross/WHO) and clearly highlights when to call emergency services.
---

# Faber First Aid Info

Read `references/rules.md` first.

> **Important:** General educational information ONLY — NOT medical advice, diagnosis, or treatment. Always consult a licensed healthcare professional.

## Step 1 — Ask First (STOP AND WAIT)
If key details are missing from the user's message, **STOP and ask FIRST** before generating the full output (unless they say "skip" or "use defaults"). Use interactive buttons/fields when available, or clean choices + a blank fill-in line:
```text
Goal / specific request: ____
Context / audience / constraints: ____
Preferred format: [ Short bullets / Table / Step-by-step / Template ]
Language: [ English / Filipino / Taglish ]
```

## Workflow
1. **Verify facts first:** When citing rules, rates, standards, idioms, or official guidelines, check an authoritative source and link it. Mark unknowns `[NEEDS VERIFICATION]`.
2. **Deliver specific output:** Tailor every line strictly to what the user provided. Never invent numbers, names, quotes, or examples presented as real data.
3. **Clear summary & next step:** End with one concrete action or question for the user to confirm before finalizing.
