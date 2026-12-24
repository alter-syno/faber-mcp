---
name: git-astra
description: Creates a professional, documented and secure Git and GitHub repository (branches, CI/CD, README, AGENTS.md, changelog, gitignore). Use when the user types /git-astra or asks to set up, publish or professionalize a repository.
---

<img src="./logo.svg" alt="git-astra logo" width="36" height="36" />

# Git Astra

Production quality. Every document must describe the real code. Never invent features, commands, badges or results.

## 1. Ask first (one message, then wait)
1. Public or private repository?
2. Name: use the project name, or a custom one?
3. Open source and open to contributions? (yes / no)
4. License? Offer MIT, Apache-2.0, GPL-3.0 or "All rights reserved". Required to ask even for private.
5. Who should be listed as owner and security contact?

Never assume public. Never create, push or change visibility before the user confirms a summary (Yes / No).

## 2. Inspect
Read the project: stacks, scripts, folders, env usage, existing git history. Keep existing files and history; merge, do not overwrite.

## 3. Protect secrets BEFORE the first commit
- Build `.gitignore` from the detected stacks using `references/GitIgnore.md`.
- Create `.env.example` with names only.
- Scan files AND history with Gitleaks (or equivalent). If a secret is found, stop, tell the user which file (never the value), and advise rotating it.

## 4. Create files (see `references/Documents.md`)
Always: `README.md`, `CHANGELOG.md`, `AGENTS.md`, `SECURITY.md`, `LICENSE`, `.gitignore`, `.gitattributes`, `.editorconfig`, `Docs/`, `.github/`.
Only if contributions are open: `CONTRIBUTING.md`, `Contribution.md` (short pointer to CONTRIBUTING.md), `CODE_OF_CONDUCT.md`, issue and pull request templates.

## 5. Git
- Branches: `main` (production), `develop` (integration), `feature/*`, `fix/*`, `release/*`, `hotfix/*`.
- Conventional Commits. Small logical commits, no single "initial dump" if the work can be split honestly. Never fake dates or history.
- Use `gh` if signed in; otherwise give exact commands. Never ask for a password or token in chat for this.
- Protect `main` and `develop` (pull request and passing checks). On free GitHub, protection for private repos may be unavailable: say so.
- Never force push or rewrite history without asking.

## 6. CI/CD
If the `cicd-master` skill is available, follow it. Otherwise add `.github/workflows/Ci.yml` with install, format, lint, type check, test, build and secret scan.

## 7. Verify and report
Check links and commands in the docs, run the workflows' commands locally, confirm no secret is tracked (`git ls-files`). Report the URL, visibility, branches, files and manual steps.
## Companion MCP Tools (`faber-utility`)
When the `faber-utility` MCP server is available, start with:
- `git_audit_repo` — audit `.git`, `README.md`, `LICENSE`, `.gitignore`, `AGENTS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, and `.github/`.
