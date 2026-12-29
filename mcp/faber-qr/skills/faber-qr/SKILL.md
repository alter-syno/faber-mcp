---
name: faber-qr
description: Entry point and router for Faber QR (5 specialist skills) — Spec-compliant QR code payloads (SVG/print sizing), Wi-Fi QR cards, vCard contacts, UTM campaign link builders, and Markdown/HTML dead-link auditing.
---

# Faber QR Router (`faber-qr`)

> **Category:** Utilities · **Total Skills:** 6 (1 router + 5 specialists)
> **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify version-sensitive facts online before answering.**

## 1. Purpose & Audience
Spec-compliant QR code payloads (SVG/print sizing), Wi-Fi QR cards, vCard contacts, UTM campaign link builders, and Markdown/HTML dead-link auditing.

- **Built for:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Zero-slop standard:** Direct, concrete, verified, practitioner-grade outputs — never generic AI filler.
- **Fact-check mandate:** Verify OS flags, RFC specs, platform limits, and syntax online first; mark anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-qr-gen` | Print & Screen QR Code Spec, Payload & Sizing Guide | Builds clean QR payloads with proper ISO/IEC 18004 error correction, quiet zones, contrast ratios, and scan-distance sizing. |
| `faber-wifi-qr` | Wi-Fi Guest Access QR Payload & Print Card Builder | Formats standards-compliant `WIFI:` QR strings with exact special-character escaping and guest-network security checks. |
| `faber-vcard-gen` | Cross-Platform vCard (`.vcf`) & Contact QR Generator | Creates clean vCard 3.0/4.0 contact files and compact QR payloads that import cleanly on iOS, Android, Outlook, and Google Contacts. |
| `faber-utm-build` | UTM Campaign Link Builder & Analytics Governance | Constructs clean, lowercase, GA4-consistent UTM tracking URLs with naming governance and existing-query-param preservation. |
| `faber-link-check` | Markdown & HTML Dead-Link & Redirect Auditor | Audits docs, READMEs, and web pages for broken relative paths, missing anchors, HTTP-only URLs, and redirect chains. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-qr` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) plus an **optional free-text input field**:

```text
Which Faber QR task do you need?
1. `faber-qr-gen` — Print & Screen QR Code Spec, Payload & Sizing Guide
2. `faber-wifi-qr` — Wi-Fi Guest Access QR Payload & Print Card Builder
3. `faber-vcard-gen` — Cross-Platform vCard (`.vcf`) & Contact QR Generator
4. `faber-utm-build` — UTM Campaign Link Builder & Analytics Governance
5. `faber-link-check` — Markdown & HTML Dead-Link & Redirect Auditor
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills (e.g. clean + convert, or audit + organize), run them in **safe sequential order**: **Inspect → Dry-Run Preview → Confirm → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive or irreversible operations without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-env` or `secret-injector` when handling `.env` files or API keys.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Verified version-sensitive commands, limits, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets or PII leaked.
- [ ] Confirmed dry-run preview precedes any destructive/batch file or automation change.
- [ ] Output is compact, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-qr` — *"Help me choose the right Faber QR workflow. Ask me quick interactive questions first."*
- `/faber-qr-gen` — *"Run print & screen qr code spec, payload & sizing guide with a dry-run preview first."*
- `/faber-link-check` — *"Design markdown & html dead-link & redirect auditor using verified standards."*
