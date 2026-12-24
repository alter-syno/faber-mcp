# Security Policy

## Reporting a Vulnerability

If you discover a security issue in any **Faber MCP** server (such as SQL/NoSQL injection, identifier escaping bugs, path traversal bypasses, secret leakage in `.env` tools, or unsafe defaults), please do **not** open a public issue. Report it privately through GitHub Security Advisories on the repository.

## Safe Defaults

- Read-only mode flags (e.g., `FABER_SQL_READ_ONLY=true`) block write and destructive operations.
- Path restriction flags (e.g., `FABER_SQL_RESTRICT_PATHS=true`) confine file operations to configured directories, the working directory, OS temp directory, and explicitly allowed roots.
- `faber-env` should mask secret values by default when returning results to an LLM context.
- Never commit database credentials, API keys, or `.env` files to source control.
