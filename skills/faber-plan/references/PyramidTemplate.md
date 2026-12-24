# Pyramid Prompt Plan Template (`implementation_plan.md`)

```markdown
# Implementation Plan: <Project / Feature Name>

## 1. Apex: Goal & Real-World Constraints
- **Objective**: <Concrete, true-to-life description of what is being built>
- **Users**: <Who uses it and what problem it solves>
- **Budget**: \$0/month (Free-tier optimized)

## 2. Layer 1: Verified Stack & Free-Tier Limits
| Layer | Choice (Verified Version) | Free-Tier Limit & Mitigation |
| :--- | :--- | :--- |
| Frontend | ... | ... |
| Backend | ... | ... |
| Database | ... | ... |
| Auth | ... | ... |
| Media / Email | ... | ... |

## 3. Layer 2: Concrete Architecture & Files
- **Folder / File Map**: Exact paths to create or modify
- **Data Model / Schema**: Exact collections/tables and fields
- **API Endpoints**: Method, path, auth requirement, request/response shape
- **Security & Validation**: Server-side checks, rate limits, env vars (`.env.example`)
- **UI States**: Loading skeletons, empty states, error states, mobile (`360px`) / tablet (`768px`) / desktop (`1440px`)

## 4. Layer 3: Phased Implementation & Verification
- **Phase 1**: <Scope, files, verification command>
- **Phase 2**: <Scope, files, verification command>
- **Phase 3**: <Scope, files, verification command>

## 5. Open Questions / Revisions
- <Any remaining user decisions before starting Phase 1>
```
