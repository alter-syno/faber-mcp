# Faber Life Admin (`faber-life-admin`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Everyday paperwork & adulting ops: ID renewals, payday bill calendars, vital document vaults, insurance comparisons, ICE binders, bank/telco disputes, moving checklists, appointment prep, and tax folders.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-life-admin`](./skills/faber-life-admin/SKILL.md) | Faber Life Admin Router | Entry point that routes to the matching specialist skill |
| [`faber-id-renew`](./skills/faber-id-renew/SKILL.md) | Passport, Driver's License & Government ID Renewal Checklist | Prepares required documents, appointment steps, photo rules, and verification links for ID renewals without wasted trips. |
| [`faber-bill-cal`](./skills/faber-bill-cal/SKILL.md) | Payday-Synced Monthly Bill Calendar & Zero-Late-Fee Plan | Aligns every recurring bill, due date, and autopay buffer to your exact paydays so late fees disappear. |
| [`faber-doc-vault`](./skills/faber-doc-vault/SKILL.md) | Vital Personal & Family Document Vault Organizer | Designs a simple, fire/flood-aware physical + encrypted digital folder structure for birth certificates, titles, IDs, and records. |
| [`faber-insure-cmp`](./skills/faber-insure-cmp/SKILL.md) | Plain-English Insurance Policy Comparator (HMO / Health / Life / Auto) | Compares 2–4 insurance quotes side-by-side on coverage limits, exclusions, deductibles, waiting periods, and claim process (not licensed insurance advice). |
| [`faber-emergency-binder`](./skills/faber-emergency-binder/SKILL.md) | In-Case-of-Emergency (ICE) Family Info Binder | Builds a clean, non-secret family emergency reference (contacts, banks/policies list, utilities, medical notes) so loved ones aren't stranded. |
| [`faber-bank-dispute`](./skills/faber-bank-dispute/SKILL.md) | Unauthorized Charge, Failed Transfer & ATM Dispute Kit | Guides immediate card/account protection and drafts concise, reference-numbered dispute follow-ups for banks and e-wallets. |
| [`faber-telco-fix`](./skills/faber-telco-fix/SKILL.md) | Internet & Mobile Outage Escalation & Bill-Rebate Script | Structures outage logs, rebate calculations, retention/downgrade calls, and regulator escalations for ISPs and mobile carriers. |
| [`faber-address-chg`](./skills/faber-address-chg/SKILL.md) | Moving & Change-of-Address Master Checklist | Ensures every bank, ID, utility, delivery app, employer, and school gets updated in the right order when you relocate. |
| [`faber-appt-prep`](./skills/faber-appt-prep/SKILL.md) | Clinic, Embassy, Bank & Office Appointment Prep Sheet | Builds a tight one-page packet of required documents, exact fees, backup copies, and questions before any important appointment. |
| [`faber-tax-folder`](./skills/faber-tax-folder/SKILL.md) | Year-Round Tax Receipt & Certificate Organizer | Sets up a simple monthly folder & spreadsheet tracker for income, withholding certs, and deductible receipts (not tax/legal advice). |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-life-admin`)
- **Local Installer:** Select `faber-life-admin` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
