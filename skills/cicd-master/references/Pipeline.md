# Pipeline

| Workflow | Runs on | Does |
|---|---|---|
| Ci | pull request, push to main and develop | lockfile install, format, lint, types, unit tests, build, Docker build |
| E2E | pull request to main | Playwright against a test database, synthetic data |
| Security | pull request, weekly | Gitleaks, Semgrep, dependency audit, Trivy image scan; CodeQL where free |
| Deploy | push to main or manual | migrate, deploy server (Render hook), deploy client (Vercel), smoke test |
| Release | version tag | changelog notes and GitHub release |
| KeepAlive / Jobs | schedule, only if the project needs it | backup health ping, signed job run |

## Server steps by stack
- Django: Ruff, mypy, pytest
- Express: ESLint, tsc, Vitest
- C#: dotnet format, build, test
- Java: Spotless, Maven or Gradle test
- Rust: fmt, clippy with warnings denied, test, audit

## Hardening
- `permissions: contents: read` by default; add more per job only
- Pin third-party actions to a commit SHA
- `concurrency` to cancel old runs, but never cancel a running deploy or migration
- `timeout-minutes` on every job; cache dependencies; path filters
- Do not use `pull_request_target` to run untrusted code; never give fork pull requests secrets
- Do not put user-controlled text directly into shell commands
- Upload reports only after checking they hold no secrets or local paths; short retention

## Deploy safety
- Deploy only after checks pass. Turn off the hosts' own auto deploy to avoid deploying twice.
- Migrations must be backward compatible (add first, remove later). Back up before risky ones.
- Rollback: redeploy the previous version; never assume a database migration can be undone.

## Free limits to tell the user
Private repos have limited Actions minutes. Some protections (required reviewers, branch protection) may need a paid plan on private repos. Scheduled workflows can run late.
