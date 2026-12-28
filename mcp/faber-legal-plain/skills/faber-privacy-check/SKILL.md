---
name: faber-privacy-check
description: Audits a website or app privacy notice against basic transparency and data-privacy principles (incl. PH Data Privacy Act). Use for privacy policy review, Data Privacy Act, GDPR.
---

# Faber Privacy Check
Read `references/rules.md`.

## Step 1: ask only what is missing, then wait
```text
Country / law context: [ Philippines (RA 10173) / GDPR / CCPA / General ]
Paste privacy policy URL or text: ____
What data does your app actually collect (login, email, payments, analytics)?: ____
```

## Audit Checklist
Check and mark `Present / Unclear / Missing`:
- Controller identity & contact (DPO email if required)
- Exact categories of data collected & purpose for each
- Third-party processors/SDKs (analytics, payment, email, auth)
- Retention period & deletion/access request process
- Cookies/tracking disclosure & security summary
- Children's data & breach-contact wording
List gaps ranked **High / Medium / Low** with plain-English rewrite suggestions (not formal legal compliance certification).

## Watch for
- Compare the policy with what the app actually collects
- Consent must be specific, and withdrawal explained

## Done when
Gaps ranked with suggested wording.

## Optional apps
If connected, you may offer: drive or repository (policy, SDK list). See `references/rules.md`.
