---
name: faber-brevo
description: Enforce Brevo for all project email services, inspect masked Brevo env keys, generate non-generic HTML email templates, and run strict Email QA against AI slop and emoji icons. Use when the user types /faber-brevo.
---

# Faber Brevo

## What this does
Sets up your app's emails (welcome, verify, code, password reset, receipt) through Brevo, and makes them look clean.

## How to ask
```
/faber-brevo add a password reset email
/faber-brevo check my email setup
/faber-brevo review the templates in Server/Emails
```

## Words used here
| Word | Meaning |
|---|---|
| Transactional email | An email sent because a user did something |
| Verified sender | A from-address Brevo has confirmed you own |
| Preheader | Preview text shown beside the subject |
| OTP | A one-time code |

## Hard rules
1. All project email goes through Brevo (API `https://api.brevo.com/v3/smtp/email` or SMTP).
2. `BREVO_API_KEY` stays on the server. Never print or commit it.
3. Never send a real email without the user's approval.
4. Escape user data placed in templates.

## Tools
These MCP tools belong to the `faber-brevo` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `brevo_check_config` | Checks `BREVO_*` keys, masked |
| `brevo_generate_template` | Creates a table-based template and runs QA |
| `brevo_qa_email_template` | Audits an HTML template |
| `brevo_policy` | Returns the email policy |

## Steps
1. Check config. List missing variable names (API key, verified sender).
2. Ask which emails are needed, if unclear.
3. Build each template with a subject, preheader, HTML and plain-text version.
4. Add server-side sending with a timeout, limited retries, rate limits and safe logs.
5. Run the template QA. Test with fake data; send a real test only if approved.

## Template standard
560-600px table layout, inline styles, readable on mobile, one clear button plus the link as text, image `alt`, footer saying why the email arrived. No emoji icons, no buzzwords ("elevate", "seamless"), no "dear valued customer". Codes and reset links expire and are single-use.

## Related
`faber-env`, `faber-mail`, `faber-qa-design`, if installed.

## Guide and examples
### Env variables
```
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
BREVO_SENDER_NAME=
```
### Sending (server only)
`POST https://api.brevo.com/v3/smtp/email` with header `api-key`:
```json
{ "sender": {"name": "App", "email": "from env"},
  "to": [{"email": "user@example.com"}],
  "subject": "Reset your password",
  "htmlContent": "<html>...</html>",
  "textContent": "Reset your password: <link>" }
```
### What each email needs
| Email | Must include |
|---|---|
| Verify | Button, text link, expiry time |
| Password reset | Expiry, "ignore this if it wasn't you" |
| Code | Large code, expiry, never share it |
| Receipt | Items, total, date, order number |

### Writing
- Good: "Your code is 481920. It expires in 10 minutes."
- Bad: "Dear valued customer, elevate your experience!"

## Done when
- [ ] Sender is verified
- [ ] HTML and text versions exist
- [ ] Links use the app URL from env
- [ ] Looks right on a phone
- [ ] A failed send does not crash the request

## Example report (format only, never copy the results)
```
Added: password reset email
Files: Server/Emails/PasswordReset.html
Tested: template QA passed, fake send
Still needed: verify your sender in Brevo
```

## If something goes wrong
| Problem | What to do |
|---|---|
| 401 error | The API key is wrong or missing |
| Email not arriving | Check spam, sender verification and Brevo logs |
| Daily limit reached | Check your plan's quota; queue or stop non-urgent email |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
