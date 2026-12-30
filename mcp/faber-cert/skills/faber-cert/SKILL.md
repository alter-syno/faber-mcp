---
name: faber-cert
description: Local HTTPS & Dev Cert MCP server: inspects TLS certificate chains, SANs, and expiry countdowns via Node TLS, and guides clean `mkcert` local HTTPS setup.
---

# Faber Cert — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-cert/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** developers inspecting TLS certificates, SANs, and expiry dates on local/staging hosts or setting up trusted local `https://localhost` dev certs.
> **Live Local MCP Tools:** `cert_inspect_host`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Host and port to inspect (e.g. `localhost:8443` or domain:443)** — pick an option or fill in: `____`
2. **Goal (check expiry/SANs / fix local HTTPS browser warning / debug intermediate chain)** — pick an option or fill in: `____`
3. **Local OS (Windows / macOS / Linux)** — pick an option or fill in: `____`
4. **Dev server (Next.js / Vite / Nginx / Docker)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`cert_inspect_host`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Inspect live peer certs via `cert_inspect_host`, never recommend `NODE_TLS_REJECT_UNAUTHORIZED=0` in production, flag expiry < 14 days
- **Inspect Real Cert First:** Run `cert_inspect_host` to read actual `validTo`, `daysLeft`, `issuer`, and `subjectAltName` before guessing
- **Clean Local HTTPS:** Use `mkcert` for locally trusted dev certs (`localhost`, `127.0.0.1`) instead of disabling TLS verification globally
- **Expiry Alert Thresholds:** Flag `< 30 days` as warning and `< 7 days` as urgent; verify automated ACME/Certbot renewal hooks

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `cert_inspect_host` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Setting `NODE_TLS_REJECT_UNAUTHORIZED=0` in production code (completely disables TLS security!).
- Avoid: Issuing a cert with `CN=localhost` but missing the `SAN` (`DNS:localhost, IP:127.0.0.1`) extension (rejected by modern Chrome/Safari).
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `cert_inspect_host`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
