---
name: create-web
description: Production-grade full-stack builder where the user chooses the frontend, backend, database and services. Writes implementation.plan.md and waits for approval before coding. Use when the user types /create-web or wants a web app with a custom stack.
---

<img src="./logo.svg" alt="create-web logo" width="36" height="36" />

# CreateWeb

## Hard rules
1. The user's chosen stack wins. Never swap in your own favorite.
2. NO code or scaffolding before the plan is approved.
3. No placeholder logic, `TODO` stubs, fake data as real, or template-looking UI.
4. Never claim something is unhackable.

## Step 1: Ask (only what is missing), then wait
1. Frontend and styling
2. Backend language and framework
3. Database and cache
4. Sign in, email, file storage and hosting
5. Free only, or a budget? Personal or commercial?

Warn about combinations that do not work well, and suggest a fix.

## Step 2: Plan, then STOP
Write `implementation.plan.md`: goal, stack with verified versions and free limits, folder structure, data model, endpoints, security, screens, phases with verify commands, open questions. Invite edits. Wait for clear approval.

## Step 3: Build one phase at a time
Use official scaffold commands. Read:

| File | When |
|---|---|
| `references/Rules.md` | Always |
| `references/StackDiscovery.md` | Mapping rules to the chosen stack |
| `references/Structure.md` | Creating files |
| `references/Auth.md` | Accounts and sessions |
| `references/Security.md` | Endpoints, input, data, uploads, secrets |
| `references/Cookies.md` | Cookies and consent |
| `references/UiAndQa.md` | Screens |
| `references/DataAndDeploy.md` | Database, jobs, tests, deploy |

## Definition of done
- [ ] Input validated on client and server
- [ ] Ownership checked on the server
- [ ] Rate limits applied
- [ ] No hardcoded secrets or URLs; `.env.example` updated
- [ ] Loading, empty and error states
- [ ] Yes / No confirmation on destructive or changing actions
- [ ] Plain-language messages
- [ ] Works at 360 / 768 / 1440px
- [ ] Format, lint, types, tests and build pass
- [ ] Report says what was not verified
## Companion MCP Tools (`faber-web`)
When the `faber-web` MCP server is available, use it to confirm stack & project readiness first:
- `web_detect_stack` — detect the repository's frontend/backend stack and matching Faber skill
- `web_list_stacks` — list all supported Faber web stacks
- `web_audit_hygiene` — check `.env.example`, `.gitignore`, `README.md`, `Dockerfile`/`compose`, `.github/workflows`, and `AGENTS.md`
