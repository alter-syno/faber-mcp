---
name: cicd-master
description: Builds a complete, professional CI/CD setup with GitHub Actions and a dedicated CiCd folder (checks, tests, security scans, Docker, migrations, deploy, release, rollback). Use when the user types /cicd-master or asks about pipelines, automation or deployment.
---

<img src="./logo.svg" alt="cicd-master logo" width="36" height="36" />

# CI/CD Master

Production quality, free tiers only. Build only what fits the detected stack; list what you skipped and why.

## 1. Inspect and ask
Detect stacks, package managers, test tools and hosts. Ask: public or private repo, deploy automatically or with a manual button, and which branches deploy.

## 2. Structure
GitHub only runs workflows from `.github/workflows/`, so keep triggers there and the logic in `CiCd/`.
```
.github/
  workflows/     Ci.yml, E2E.yml, Security.yml, Deploy.yml, Release.yml, KeepAlive.yml, Jobs.yml
  actions/       SetupClient/action.yml, SetupServer/action.yml
  dependabot.yml
CiCd/
  Scripts/       Check, Test, Migrate, Deploy, SmokeTest, Rollback
  Config/        non-secret settings
  Docs/          Pipeline.md, Secrets.md, Rollback.md
```
Then follow `references/Pipeline.md`.

## 3. Rules
- Never hardcode or print secrets or URLs. List the required GitHub secret names in `CiCd/Docs/Secrets.md`. If the user gives values, set them with `gh secret set` through standard input.
- Ask before the first production deploy.
- Never make a check pass by skipping or weakening it.

## 4. Verify and report
Lint workflows with `actionlint`, run the scripts locally, then check the real run if pushed. Say plainly what has not run.
## Companion MCP Tools (`faber-utility`)
When the `faber-utility` MCP server is available, inspect existing pipelines first with:
- `cicd_list_workflows` — list `.github/workflows/` and `CiCd/` files before scaffolding or modifying CI/CD.
