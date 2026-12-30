# Faber Sec Dev (`faber-sec-dev`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> AppSec & secure engineering: OWASP audits, STRIDE threat models, safe crypto/hashing, RBAC/ABAC design, CSP headers, strict input validation, secret hygiene, supply-chain security, SSRF defense, and incident playbooks.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-sec-dev`](./skills/faber-sec-dev/SKILL.md) | Faber Sec Dev Router | Entry point that routes to the matching specialist skill |
| [`faber-owasp-audit`](./skills/faber-owasp-audit/SKILL.md) | OWASP Top 10 Code & Endpoint Security Review | Audits routes, queries, auth checks, and templates against real OWASP Top 10 / API Top 10 vulnerabilities with concrete fixes. |
| [`faber-threat-model`](./skills/faber-threat-model/SKILL.md) | Fast STRIDE Threat Modeling for Features & APIs | Runs a pragmatic 30-minute STRIDE threat model (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation) before shipping sensitive features. |
| [`faber-crypto-use`](./skills/faber-crypto-use/SKILL.md) | Safe Password Hashing, Encryption & Key Rotation | Guides modern, misuse-resistant cryptography (Argon2id/bcrypt, AES-256-GCM, HMAC-SHA256, KMS/envelope encryption) without rolling custom crypto. |
| [`faber-rbac-design`](./skills/faber-rbac-design/SKILL.md) | Role-Based & Attribute-Based Access Control (RBAC/ABAC) | Designs clean permission models, org-scoped roles, deny-by-default middleware, and testable authorization matrices. |
| [`faber-csp-headers`](./skills/faber-csp-headers/SKILL.md) | Content-Security-Policy (CSP) & HTTP Security Headers | Builds tight, non-breaking CSP, HSTS, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers with Report-Only rollout. |
| [`faber-input-val`](./skills/faber-input-val/SKILL.md) | Strict Server-Side Validation, File Uploads & Sanitization | Hardens API payloads, query params, rich-text HTML, and user file uploads against injection, DoS, and stored XSS. |
| [`faber-secret-hygiene`](./skills/faber-secret-hygiene/SKILL.md) | Zero-Leak Secret Management, CI Scanning & Rotation | Eliminates hardcoded keys across repos, CI/CD, Docker images, and frontend bundles with pre-commit scanning and clean rotation drills. |
| [`faber-dep-sec`](./skills/faber-dep-sec/SKILL.md) | Software Supply-Chain & CI/CD Pipeline Hardening | Locks down lockfiles, GitHub Actions permissions, pinned commit SHAs, and dependency provenance against supply-chain attacks. |
| [`faber-ssrf-check`](./skills/faber-ssrf-check/SKILL.md) | SSRF, Open-Redirect & Webhook-Fetch Defense | Protects URL previewers, PDF generators, image fetchers, and OAuth redirects from internal-network SSRF and cloud metadata theft. |
| [`faber-sec-incident`](./skills/faber-sec-incident/SKILL.md) | AppSec Breach Triage & Containment Playbook | Provides a calm, ordered containment checklist for exposed keys, suspicious DB access, compromised accounts, or active attacks. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-sec-dev`)
- **Local Installer:** Select `faber-sec-dev` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
