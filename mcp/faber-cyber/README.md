# Faber Cyber (`faber-cyber`)

> **Security & Ops Suite · 11 Skills** (1 router + 10 specialists)
> Personal cybersecurity & privacy: password/passkey audits, phishing checks, 2FA migration, device privacy hardening, router Wi-Fi security, breach response, scam detection, safe device wiping, family safety, and basic OPSEC.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-cyber`](./skills/faber-cyber/SKILL.md) | Faber Cyber Router | Entry point that routes to the matching specialist skill |
| [`faber-pass-audit`](./skills/faber-pass-audit/SKILL.md) | Password Manager, Passkeys & Recovery-Code Rollout | Moves you off reused passwords onto a clean password manager + passkeys + safe offline recovery plan without getting locked out. |
| [`faber-phish-check`](./skills/faber-phish-check/SKILL.md) | Safe Phishing Email, SMS, Link & Header Analyzer | Inspects pasted suspicious texts, emails, sender domains, and URLs for spoofing/phishing signals without clicking risky links. |
| [`faber-2fa-plan`](./skills/faber-2fa-plan/SKILL.md) | App & Hardware-Key MFA Migration Plan | Upgrades critical accounts off vulnerable SMS codes onto TOTP authenticator apps, passkeys, or hardware security keys. |
| [`faber-privacy-lock`](./skills/faber-privacy-lock/SKILL.md) | Browser, Phone & Social Account Privacy Hardening | Locks down tracking, app permissions, ad profiling, and overshared social profiles in 20 minutes without breaking daily apps. |
| [`faber-wifi-secure`](./skills/faber-wifi-secure/SKILL.md) | Home Router, WPA3 & Guest-IoT Network Hardening | Secures home Wi-Fi routers with updated firmware, strong encryption, disabled WPS/UPnP, and isolated guest/IoT networks. |
| [`faber-breach-resp`](./skills/faber-breach-resp/SKILL.md) | First-60-Minutes Account or Card Compromise Runbook | Gives a calm, exact, priority-ordered containment checklist the moment an account, email, phone, or card is compromised. |
| [`faber-scam-check`](./skills/faber-scam-check/SKILL.md) | Job, Crypto, Rental, Parcel & Marketplace Scam Auditor | Evaluates suspicious offers or messages against known fraud playbooks and gives a clear Red / Yellow / Green verdict. |
| [`faber-device-wipe`](./skills/faber-device-wipe/SKILL.md) | Safe Backup & Factory-Reset Checklist Before Selling/Repairing | Ensures zero personal data, photos, SIM/eSIM, or Activation Locks remain when selling, gifting, or sending a device for repair. |
| [`faber-family-safe`](./skills/faber-family-safe/SKILL.md) | Family, Kids & Senior Practical Digital Safety Setup | Creates a balanced, age-appropriate safety setup (DNS filtering, app approvals, emergency contacts, scam drills) without spyware drama. |
| [`faber-opsec-basic`](./skills/faber-opsec-basic/SKILL.md) | Personal Digital Footprint & Public-Metadata Audit | Reduces unnecessary public exposure of your home address, phone number, birthday, and old accounts across search engines and social media. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-cyber`)
- **Local Installer:** Select `faber-cyber` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
