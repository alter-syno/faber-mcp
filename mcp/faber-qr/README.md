# Faber QR (`faber-qr`)

> **Utilities Suite · 6 Skills** (1 router + 5 specialists)
> Spec-compliant QR code payloads (SVG/print sizing), Wi-Fi QR cards, vCard contacts, UTM campaign link builders, and Markdown/HTML dead-link auditing.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-qr`](./skills/faber-qr/SKILL.md) | Faber QR Router | Entry point that routes to the matching specialist skill |
| [`faber-qr-gen`](./skills/faber-qr-gen/SKILL.md) | Print & Screen QR Code Spec, Payload & Sizing Guide | Builds clean QR payloads with proper ISO/IEC 18004 error correction, quiet zones, contrast ratios, and scan-distance sizing. |
| [`faber-wifi-qr`](./skills/faber-wifi-qr/SKILL.md) | Wi-Fi Guest Access QR Payload & Print Card Builder | Formats standards-compliant `WIFI:` QR strings with exact special-character escaping and guest-network security checks. |
| [`faber-vcard-gen`](./skills/faber-vcard-gen/SKILL.md) | Cross-Platform vCard (`.vcf`) & Contact QR Generator | Creates clean vCard 3.0/4.0 contact files and compact QR payloads that import cleanly on iOS, Android, Outlook, and Google Contacts. |
| [`faber-utm-build`](./skills/faber-utm-build/SKILL.md) | UTM Campaign Link Builder & Analytics Governance | Constructs clean, lowercase, GA4-consistent UTM tracking URLs with naming governance and existing-query-param preservation. |
| [`faber-link-check`](./skills/faber-link-check/SKILL.md) | Markdown & HTML Dead-Link & Redirect Auditor | Audits docs, READMEs, and web pages for broken relative paths, missing anchors, HTTP-only URLs, and redirect chains. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-qr`)
- **Local Installer:** Select `faber-qr` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
