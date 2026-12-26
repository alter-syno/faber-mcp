# Security Policy

## Reporting a Vulnerability

If you discover a security issue in any **Faber MCP** package (`mcp/*`, `server/`, or `client/` — such as SQL/NoSQL injection, identifier escaping bugs, path traversal bypasses, symlink escapes, secret leakage in `.env` tools, or unsafe defaults), please do **not** open a public issue. Report it privately through **GitHub Security Advisories** on the repository.

## Safe Defaults

- **Read-only & path confinement:** `faber-sql` supports `FABER_SQL_READ_ONLY=true` and `FABER_SQL_RESTRICT_PATHS=true`. `faber-student` and `faber-teacher` are strictly read-only on user source files, confine reads inside the project root, block `..` / symlink escapes, and write outputs only inside `faber-docs/` or `faber-teacher-docs/`.
- **Secret protection:** `faber-env` masks secret values by default. Scanners skip `.env*`, private keys (`*.pem`, `*.key`, `id_rsa`), and credential files and never copy secrets into manifests, `Prompt.md`, or exports.
- **Remote web gateway (`server/`):** Exposes only the **46 web-accessible skills**; the **12 local-PC-only skills** are excluded. Includes rate limiting, CORS controls, and optional `FABER_SERVER_TOKEN` Bearer auth.
- **Student & respondent privacy:** Never commit student records, respondent personal data, database credentials, API keys, or `.env` files to source control.
- **Public client config (`client/`):** Only public read-only URLs (`NEXT_PUBLIC_*`) are exposed to browsers; private credentials are never bundled in client code.
