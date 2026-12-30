---
name: faber-sec-dev
description: Entry point and router for Faber Sec Dev (10 specialist skills) — AppSec & secure engineering: OWASP audits, STRIDE threat models, safe crypto/hashing, RBAC/ABAC design, CSP headers, strict input validation, secret hygiene, supply-chain security, SSRF defense, and incident playbooks.
---

# Faber Sec Dev Router (`faber-sec-dev`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** OWASP Top 10 / ASVS, NIST SP 800-63B, defense-in-depth, zero hardcoded secrets, verify library CVEs online (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
AppSec & secure engineering: OWASP audits, STRIDE threat models, safe crypto/hashing, RBAC/ABAC design, CSP headers, strict input validation, secret hygiene, supply-chain security, SSRF defense, and incident playbooks.

- **Built for:** developers and security-minded engineers building hardened web/API apps, threat models, RBAC, CSP, and safe cryptography.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-owasp-audit` | OWASP Top 10 Code & Endpoint Security Review | Audits routes, queries, auth checks, and templates against real OWASP Top 10 / API Top 10 vulnerabilities with concrete fixes. |
| `faber-threat-model` | Fast STRIDE Threat Modeling for Features & APIs | Runs a pragmatic 30-minute STRIDE threat model (Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation) before shipping sensitive features. |
| `faber-crypto-use` | Safe Password Hashing, Encryption & Key Rotation | Guides modern, misuse-resistant cryptography (Argon2id/bcrypt, AES-256-GCM, HMAC-SHA256, KMS/envelope encryption) without rolling custom crypto. |
| `faber-rbac-design` | Role-Based & Attribute-Based Access Control (RBAC/ABAC) | Designs clean permission models, org-scoped roles, deny-by-default middleware, and testable authorization matrices. |
| `faber-csp-headers` | Content-Security-Policy (CSP) & HTTP Security Headers | Builds tight, non-breaking CSP, HSTS, X-Frame-Options, Referrer-Policy, and Permissions-Policy headers with Report-Only rollout. |
| `faber-input-val` | Strict Server-Side Validation, File Uploads & Sanitization | Hardens API payloads, query params, rich-text HTML, and user file uploads against injection, DoS, and stored XSS. |
| `faber-secret-hygiene` | Zero-Leak Secret Management, CI Scanning & Rotation | Eliminates hardcoded keys across repos, CI/CD, Docker images, and frontend bundles with pre-commit scanning and clean rotation drills. |
| `faber-dep-sec` | Software Supply-Chain & CI/CD Pipeline Hardening | Locks down lockfiles, GitHub Actions permissions, pinned commit SHAs, and dependency provenance against supply-chain attacks. |
| `faber-ssrf-check` | SSRF, Open-Redirect & Webhook-Fetch Defense | Protects URL previewers, PDF generators, image fetchers, and OAuth redirects from internal-network SSRF and cloud metadata theft. |
| `faber-sec-incident` | AppSec Breach Triage & Containment Playbook | Provides a calm, ordered containment checklist for exposed keys, suspicious DB access, compromised accounts, or active attacks. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-sec-dev` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Sec Dev task do you need?
1. `faber-owasp-audit` — OWASP Top 10 Code & Endpoint Security Review
2. `faber-threat-model` — Fast STRIDE Threat Modeling for Features & APIs
3. `faber-crypto-use` — Safe Password Hashing, Encryption & Key Rotation
4. `faber-rbac-design` — Role-Based & Attribute-Based Access Control (RBAC/ABAC)
5. `faber-csp-headers` — Content-Security-Policy (CSP) & HTTP Security Headers
6. `faber-input-val` — Strict Server-Side Validation, File Uploads & Sanitization
7. `faber-secret-hygiene` — Zero-Leak Secret Management, CI Scanning & Rotation
8. `faber-dep-sec` — Software Supply-Chain & CI/CD Pipeline Hardening
9. `faber-ssrf-check` — SSRF, Open-Redirect & Webhook-Fetch Defense
10. `faber-sec-incident` — AppSec Breach Triage & Containment Playbook
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-sec-dev` — *"Help me choose the right Faber Sec Dev skill. Ask me quick interactive questions first."*
- `/faber-owasp-audit` — *"Run owasp top 10 code & endpoint security review with real verified baselines."*
- `/faber-sec-incident` — *"Walk me through appsec breach triage & containment playbook step by step."*
