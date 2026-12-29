---
name: faber-online-life
description: Entry point and router for Faber Online Life (10 specialist skills) — Everyday digital life made simple: e-wallets & QR pay, safer online checkout, locked-account recovery, Smart TV/streaming setup, easy smart-home plugs, surviving clunky gov portals, social cleanup, deliveries, simple passwords, and asking for tech help.
---

# Faber Online Life Router (`faber-online-life`)

> **Category:** Non-Tech Guides · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Zero raw OTP/PIN/card sharing, official portal verification (`[VERIFY]`), calm step-by-step troubleshooting.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Everyday digital life made simple: e-wallets & QR pay, safer online checkout, locked-account recovery, Smart TV/streaming setup, easy smart-home plugs, surviving clunky gov portals, social cleanup, deliveries, simple passwords, and asking for tech help.

- **Built for:** everyday non-techy people navigating e-wallets, online payments, account lockouts, Smart TVs, government portals, social privacy, and parcel deliveries calmly.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-ewallet-guide` | Safe Everyday E-Wallet & QR Pay Guide (GCash / Maya / PayPal) | Prevents wrong-number transfers, fake QR swaps, and phishing links while keeping daily mobile payments effortless. |
| `faber-online-pay` | Safer Online Checkout: Debit vs Credit vs Virtual Cards | Explains in plain language which payment method protects your money best for shopping, travel, and subscriptions. |
| `faber-account-recover` | Calm Locked-Out Account Recovery (Gmail, Facebook, Apple, IG) | Walks through official recovery flows step-by-step when you forget a password, lose a phone, or get locked out — avoiding 'recovery scammers'. |
| `faber-tv-stream` | Smart TV, Chromecast/Fire Stick & Phone Casting Made Easy | Solves Wi-Fi setup, casting from iPhone/Android to TV, buffering video, and 'picture works but no sound' cleanly. |
| `faber-smart-home` | Simple Smart Bulb, Plug & Wi-Fi Camera Setup | Gets basic smart plugs, bulbs, and indoor pet/home cameras connected smoothly on 2.4 GHz Wi-Fi with proper privacy. |
| `faber-gov-portal` | Survive Clunky Government, School & Bank Web Portals | Fixes the classic portal errors ('File too large', 'Invalid format', blank submit button, timeout) in plain steps. |
| `faber-social-clean` | Easy Facebook, Instagram & TikTok Privacy Cleanup | Walks non-techy users through locking old posts, hiding friends lists, untagging awkward photos, and blocking/reporting harassers. |
| `faber-delivery-help` | Smooth Parcel Tracking, Map Pins & Missing-Order Fixes | Stops lost couriers by setting accurate drop-off pins/notes and gives crisp evidence templates for missing or wrong deliveries. |
| `faber-pass-simple` | Remember Strong Logins Easily (Zero Sticky Notes) | Teaches a dead-simple system for strong, memorable logins using passphrases + built-in Apple/Google/Bitwarden password savers. |
| `faber-help-ask` | How to Ask for Tech Help So It Gets Fixed in 1 Minute | Shows non-techy users the exact 4 facts and clean screenshot to send family or support so problems get solved on the first reply. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-online-life` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Online Life task do you need?
1. `faber-ewallet-guide` — Safe Everyday E-Wallet & QR Pay Guide (GCash / Maya / PayPal)
2. `faber-online-pay` — Safer Online Checkout: Debit vs Credit vs Virtual Cards
3. `faber-account-recover` — Calm Locked-Out Account Recovery (Gmail, Facebook, Apple, IG)
4. `faber-tv-stream` — Smart TV, Chromecast/Fire Stick & Phone Casting Made Easy
5. `faber-smart-home` — Simple Smart Bulb, Plug & Wi-Fi Camera Setup
6. `faber-gov-portal` — Survive Clunky Government, School & Bank Web Portals
7. `faber-social-clean` — Easy Facebook, Instagram & TikTok Privacy Cleanup
8. `faber-delivery-help` — Smooth Parcel Tracking, Map Pins & Missing-Order Fixes
9. `faber-pass-simple` — Remember Strong Logins Easily (Zero Sticky Notes)
10. `faber-help-ask` — How to Ask for Tech Help So It Gets Fixed in 1 Minute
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
- `/faber-online-life` — *"Help me choose the right Faber Online Life skill. Ask me quick interactive questions first."*
- `/faber-ewallet-guide` — *"Run safe everyday e-wallet & qr pay guide (gcash / maya / paypal) with real verified baselines."*
- `/faber-help-ask` — *"Walk me through how to ask for tech help so it gets fixed in 1 minute step by step."*
