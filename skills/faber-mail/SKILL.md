---
name: faber-mail
description: Test local emails (Mailpit/MailHog), extract OTPs and verification links, and store/inspect local webhook payloads via the faber-mail MCP server.
---

# Faber Mail — Agent Skill Guide

Use `faber-mail` when testing signup, password reset, magic links, OTP codes, or local webhooks.

## Tools
- `mail_detect_sink` — probe local SMTP (`1025`) and Mailpit/MailHog web UI (`8025`).
- `mail_list_messages` — fetch recent captured emails from local Mailpit API.
- `mail_extract_otp_links` — extract numeric OTP codes and HTTP links from any email body.
- `mail_webhook_save` — save a local webhook JSON payload for inspection or replay testing.
- `mail_webhook_list` — list saved local webhook payloads.
- `mail_webhook_clear` (**risky — `confirm: true`**) — clear all saved local webhook payloads.

## Recommended Workflow
1. Run `mail_detect_sink` before attempting to read emails.
2. Use `mail_list_messages` and `mail_extract_otp_links` to quickly retrieve verification links or OTPs.
3. Never commit real user emails or live webhook secrets; mask sensitive tokens when summarizing.
4. Confirm with the user before calling `mail_webhook_clear` with `confirm: true`.
