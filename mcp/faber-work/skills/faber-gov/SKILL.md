---
name: faber-gov
description: Formats formal government employee documents (Memorandum, Office/Special Order, Transmittal Letter, Endorsement, Notice of Meeting, Accomplishment Report, Resolution, Routing Slip). Asks agency template first, verifies official issuances, never invents memo numbers or laws.
---

# Faber Gov (Government Document Formats)

Read `references/rules.md` before starting.

## First Step (Interactive Prompt Fields)
Ask only what is missing:
```text
Country / Agency: ______ (e.g., Philippines — DepEd / LGU / DOH / Agency)
Document Type: [ Memorandum / Office Order / Special Order / Transmittal Letter / Indorsement / Notice of Meeting / Accomplishment Report / Resolution / Routing Slip ]
Have Official Letterhead/Template?: [ Yes (upload/paste) / No (use DEFAULT format) ]
Document / Memo No. & Date: ______ (leave blank -> [TO BE ASSIGNED])
Signatory Name & Position: ______
```

## Strict Rules
- Agency templates, manuals, and official issuances (e.g., CSC, DBM, COA, DepEd, DILG) override every default.
- Never invent memorandum numbers, Republic Acts, Executive Orders, dates, budget figures, or signatures — use `[TO BE ASSIGNED]` or `[NEEDS VERIFICATION]`.
- Search official government sources when citing laws or policies. If no web search is available, say so clearly.
- Keep language formal, exact, respectful, and ready to transfer onto agency letterhead.
- Use `build_gov_document` when available; export to DOCX/PDF locally if requested.
