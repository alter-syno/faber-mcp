---
name: faber-cyber
description: Entry point and router for Faber Cyber (10 specialist skills) — Personal cybersecurity & privacy: password/passkey audits, phishing checks, 2FA migration, device privacy hardening, router Wi-Fi security, breach response, scam detection, safe device wiping, family safety, and basic OPSEC.
---

# Faber Cyber Router (`faber-cyber`)

> **Category:** Security & Ops · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** NIST SP 800-63B password/MFA guidance, FIDO2/WebAuthn passkeys, OWASP personal security hygiene, zero raw secret handling, defensive-only posture.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Personal cybersecurity & privacy: password/passkey audits, phishing checks, 2FA migration, device privacy hardening, router Wi-Fi security, breach response, scam detection, safe device wiping, family safety, and basic OPSEC.

- **Built for:** everyday people, families, freelancers, and small teams protecting their accounts, phones, Wi-Fi, and money from scams and breaches.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-pass-audit` | Password Manager, Passkeys & Recovery-Code Rollout | Moves you off reused passwords onto a clean password manager + passkeys + safe offline recovery plan without getting locked out. |
| `faber-phish-check` | Safe Phishing Email, SMS, Link & Header Analyzer | Inspects pasted suspicious texts, emails, sender domains, and URLs for spoofing/phishing signals without clicking risky links. |
| `faber-2fa-plan` | App & Hardware-Key MFA Migration Plan | Upgrades critical accounts off vulnerable SMS codes onto TOTP authenticator apps, passkeys, or hardware security keys. |
| `faber-privacy-lock` | Browser, Phone & Social Account Privacy Hardening | Locks down tracking, app permissions, ad profiling, and overshared social profiles in 20 minutes without breaking daily apps. |
| `faber-wifi-secure` | Home Router, WPA3 & Guest-IoT Network Hardening | Secures home Wi-Fi routers with updated firmware, strong encryption, disabled WPS/UPnP, and isolated guest/IoT networks. |
| `faber-breach-resp` | First-60-Minutes Account or Card Compromise Runbook | Gives a calm, exact, priority-ordered containment checklist the moment an account, email, phone, or card is compromised. |
| `faber-scam-check` | Job, Crypto, Rental, Parcel & Marketplace Scam Auditor | Evaluates suspicious offers or messages against known fraud playbooks and gives a clear Red / Yellow / Green verdict. |
| `faber-device-wipe` | Safe Backup & Factory-Reset Checklist Before Selling/Repairing | Ensures zero personal data, photos, SIM/eSIM, or Activation Locks remain when selling, gifting, or sending a device for repair. |
| `faber-family-safe` | Family, Kids & Senior Practical Digital Safety Setup | Creates a balanced, age-appropriate safety setup (DNS filtering, app approvals, emergency contacts, scam drills) without spyware drama. |
| `faber-opsec-basic` | Personal Digital Footprint & Public-Metadata Audit | Reduces unnecessary public exposure of your home address, phone number, birthday, and old accounts across search engines and social media. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-cyber` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Cyber task do you need?
1. `faber-pass-audit` — Password Manager, Passkeys & Recovery-Code Rollout
2. `faber-phish-check` — Safe Phishing Email, SMS, Link & Header Analyzer
3. `faber-2fa-plan` — App & Hardware-Key MFA Migration Plan
4. `faber-privacy-lock` — Browser, Phone & Social Account Privacy Hardening
5. `faber-wifi-secure` — Home Router, WPA3 & Guest-IoT Network Hardening
6. `faber-breach-resp` — First-60-Minutes Account or Card Compromise Runbook
7. `faber-scam-check` — Job, Crypto, Rental, Parcel & Marketplace Scam Auditor
8. `faber-device-wipe` — Safe Backup & Factory-Reset Checklist Before Selling/Repairing
9. `faber-family-safe` — Family, Kids & Senior Practical Digital Safety Setup
10. `faber-opsec-basic` — Personal Digital Footprint & Public-Metadata Audit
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
- `/faber-cyber` — *"Help me choose the right Faber Cyber skill. Ask me quick interactive questions first."*
- `/faber-pass-audit` — *"Run password manager, passkeys & recovery-code rollout with real verified baselines."*
- `/faber-opsec-basic` — *"Walk me through personal digital footprint & public-metadata audit step by step."*
