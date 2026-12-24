<p align="center">
  <img src="./icons/logo.svg" alt="Faber Env logo" width="64" height="64" />
</p>

<h1 align="center">Faber Env</h1>

<p align="center">
  <strong>Open-Source Local <code>.env</code> &amp; Secrets Manager MCP Server</strong><br />
  Safely diff, sync, validate, and audit environment files across any stack without leaking secret values into LLM context.
</p>

<p align="center">
  <a href="../../README.md">← Back to Faber MCP</a>
</p>

---

## Planned Scope

- **Masked reads by default** — Inspect keys, existence, and value shapes without exposing raw secrets.
- **Diff & sync** — Compare `.env`, `.env.local`, and `.env.example` across single repos or monorepos.
- **Code reference audit** — Find missing or unused `process.env` / `import.meta.env` / `os.getenv` keys.
- **Safety checks** — Verify `.gitignore` coverage and detect accidentally tracked secret files.
