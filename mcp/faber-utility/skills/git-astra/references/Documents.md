# Documents
Keep the standard file names GitHub and tools expect.

## README.md
Summary, features, screenshots (real only), stack, architecture diagram (Mermaid), folder structure, requirements, setup, env variable table (names and purpose), run, test, build, deploy, API routes, troubleshooting, license.

## Docs/
`Architecture.md`, `Functions.md`, `Api.md`, `Database.md`, `Deployment.md`, `Guides.md`. `Functions.md` covers every exported function, class and method: purpose, inputs, output, errors, file path. Generate it from the code and update it with each change. README links to all of them.

## AGENTS.md
For AI agents: what the project is, map of folders, exact commands, conventions, architecture rules, security rules (never read out or commit secrets), how to add a feature, definition of done, what not to touch. Short and precise; link to Docs.

## CHANGELOG.md
Keep a Changelog format with Semantic Versioning: Unreleased, Added, Changed, Fixed, Security. Only real changes.

## SECURITY.md
Supported versions, how to report privately (GitHub private reporting or the given contact), what to include. Do not promise response times the owner did not agree to.

## Issues and contributions (open source only)
`.github/ISSUE_TEMPLATE/` with `bug_report.yml`, `feature_request.yml`, `config.yml`; `.github/pull_request_template.md`; `Docs/Issues.md` explaining labels and reporting. CONTRIBUTING.md covers setup, branches, commit style, tests, review.

## LICENSE
Use the official unmodified text of the chosen license with the owner's name and year.
