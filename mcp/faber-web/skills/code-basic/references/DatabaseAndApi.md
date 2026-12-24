# Database and API

## Connections
- SQLite: `DB_DRIVER=sqlite`, `DB_PATH=../database/app.sqlite` (resolve from the project root with `__DIR__`)
- MySQL: `DB_DRIVER=mysql`, `DB_HOST`, `DB_PORT=3306`, `DB_NAME`, `DB_USER`, `DB_PASS`; charset `utf8mb4`, emulated prepares off
- PostgreSQL: `DB_DRIVER=pgsql`, `DB_HOST`, `DB_PORT=5432`, `DB_NAME`, `DB_USER`, `DB_PASS`
- MongoDB: `MONGODB_URI`, `MONGODB_DB`; needs the PHP `mongodb` extension and the Composer package
- Do not use the database root account in production.
- Hosts with temporary disks lose SQLite files on redeploy.

## Every endpoint
1. Allow only the listed methods (405 otherwise).
2. Send `Content-Type: application/json; charset=utf-8`.
3. Validate input; reject unknown fields (422 with field errors).
4. Check sign in (401) and ownership (403).
5. Return `{"ok": true, "data": ...}` or `{"ok": false, "error": "Readable message"}`.
6. Log details privately; never send stack traces.

## Security
- Prepared statements only. For MongoDB, cast inputs to expected types to block operator injection.
- Escape output: `htmlspecialchars` in PHP, `textContent` in JS. No `innerHTML` with user data.
- Passwords: `password_hash` and `password_verify`.
- Sessions: `HttpOnly`, `Secure` (HTTPS), `SameSite=Lax`; regenerate the id at sign in.
- CSRF token on every state-changing request.
- Rate limit sign in and writes.
- CORS only if another origin really needs it, with an exact allow-list.
