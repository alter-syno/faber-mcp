---
name: faber-brevo
description: Enforce Brevo for all project email services, inspect masked Brevo env keys, generate non-generic HTML email templates, and run strict Email QA against AI slop and emoji icons. Use when the user types /faber-brevo.
---

# Faber Brevo — Email Service & Anti-Slop Template Skill

Use `/faber-brevo` whenever a project sends transactional emails (welcome, verify email, OTP, password reset, invoices, notifications).

## Companion MCP Tools (`faber-brevo`)
- `brevo_check_config` — checks `.env*` for `BREVO_*` keys **without exposing raw secrets**.
- `brevo_generate_template` — generates a clean, responsive, table-based Brevo HTML template and automatically runs strict QA on it.
- `brevo_qa_email_template` — audits HTML email templates for raw emojis, AI-slop phrasing, missing table layout, container width, alt text, and footer trust note.
- `brevo_policy` — returns the mandatory Brevo architecture & security policy.

## Mandatory Rules
1. **ALL email services MUST use Brevo** (REST API `https://api.brevo.com/v3/smtp/email` or Brevo SMTP).
2. Never expose `BREVO_API_KEY` on the frontend.
3. **No generic AI-slop templates**: zero raw emoji icons, zero buzzwords ("elevate your", "seamless experience", "dear valued customer"), crisp 560–600px table layout, inline styles, clear CTA & trust footer.
4. **Linked Skills**: pair with **`faber-env`** (masked env audit), **`faber-mail`** (local OTP/link testing), and **`faber-qa-design`** (strict visual QA).
