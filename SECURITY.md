# Security Policy

## Reporting a Vulnerability

If you discover a security issue in **Faber SQL** (such as SQL identifier escaping bugs, path traversal bypasses, or unsafe defaults), please do **not** open a public issue. Report it privately through GitHub Security Advisories on the repository.

## Safe Defaults

- `FABER_SQL_READ_ONLY=true` blocks all write and DDL operations.
- `FABER_SQL_RESTRICT_PATHS=true` confines all file operations to `FABER_SQL_DIR`, `FABER_SQL_EXPORT_DIR`, the current working directory, the OS temp directory, and any paths listed in `FABER_SQL_ALLOWED_ROOTS`.
- Never commit database credentials or `.env` files to source control.
