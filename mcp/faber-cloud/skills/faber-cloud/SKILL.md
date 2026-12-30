---
name: faber-cloud
description: Entry point and router for Faber Cloud (10 specialist skills) — Cloud infrastructure & FinOps: least-privilege IAM, VPC networking, S3/R2 bucket security, CDN caching, serverless limits, Terraform IaC, DR backups, observability, zero-trust, and cost tagging.
---

# Faber Cloud Router (`faber-cloud`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Least-privilege IAM, Infrastructure-as-Code (Terraform/OpenTofu), explicit RPO/RTO DR drills, verify live cloud quotas/pricing (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Cloud infrastructure & FinOps: least-privilege IAM, VPC networking, S3/R2 bucket security, CDN caching, serverless limits, Terraform IaC, DR backups, observability, zero-trust, and cost tagging.

- **Built for:** cloud engineers and developers designing secure, cost-controlled AWS, GCP, Azure, and Cloudflare production environments.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-iam-least` | Least-Privilege IAM Policies, Roles & OIDC Federation | Replaces wildcard `AdministratorAccess` and long-lived static cloud keys with scoped roles and short-lived GitHub/CI OIDC tokens. |
| `faber-vpc-net` | Clean VPC Subnetting, NAT Cost Control & Private Networking | Designs public/private subnets, security groups, and VPC endpoints without surprise NAT Gateway egress bills. |
| `faber-s3-secure` | Hardened Object Storage (S3 / R2 / GCS) & Presigned Uploads | Locks down public-access blocks, CORS, lifecycle expiry, and direct browser presigned uploads safely. |
| `faber-edge-cdn` | CDN & Edge Caching Headers (`Cache-Control`, ETag & Purge) | Configures `s-maxage`, `stale-while-revalidate`, immutable hashed assets, and cache-key isolation without leaking private pages. |
| `faber-serverless` | Serverless Functions, Cold Starts & DB-Pool Architecture | Prevents connection-pool exhaustion, cold-start spikes, and runaway recursion in AWS Lambda, Cloudflare Workers, and Vercel Functions. |
| `faber-iac-tf` | Clean Terraform / OpenTofu State, Modules & Safe Plan/Apply | Structures remote state locking, environment separation, drift checks, and zero-surprise `plan` reviews. |
| `faber-dr-backup` | Tested Disaster Recovery (RPO / RTO) & Backup Playbook | Defines honest RPO/RTO targets, automated encrypted backups, cross-region copies, and quarterly restore drills. |
| `faber-obs-stack` | Pragmatic Observability: Structured Logs, Golden Signals & Alerts | Sets up JSON structured logs, latency/error/saturation dashboards, and low-noise actionable alerts without $2,000/mo observability bills. |
| `faber-zero-trust` | Zero-Trust Internal Access (Tailscale / Cloudflare Access / Bastion) | Eliminates exposed SSH port 22 and public admin panels using identity-aware proxies and private mesh VPNs. |
| `faber-finops-tag` | Cloud Cost Allocation, Tagging & Idle-Spend Elimination | Cuts 20–50% off monthly cloud bills with strict resource tagging, budget alerts, right-sizing, and non-prod auto-shutdown. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-cloud` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Cloud task do you need?
1. `faber-iam-least` — Least-Privilege IAM Policies, Roles & OIDC Federation
2. `faber-vpc-net` — Clean VPC Subnetting, NAT Cost Control & Private Networking
3. `faber-s3-secure` — Hardened Object Storage (S3 / R2 / GCS) & Presigned Uploads
4. `faber-edge-cdn` — CDN & Edge Caching Headers (`Cache-Control`, ETag & Purge)
5. `faber-serverless` — Serverless Functions, Cold Starts & DB-Pool Architecture
6. `faber-iac-tf` — Clean Terraform / OpenTofu State, Modules & Safe Plan/Apply
7. `faber-dr-backup` — Tested Disaster Recovery (RPO / RTO) & Backup Playbook
8. `faber-obs-stack` — Pragmatic Observability: Structured Logs, Golden Signals & Alerts
9. `faber-zero-trust` — Zero-Trust Internal Access (Tailscale / Cloudflare Access / Bastion)
10. `faber-finops-tag` — Cloud Cost Allocation, Tagging & Idle-Spend Elimination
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
- `/faber-cloud` — *"Help me choose the right Faber Cloud skill. Ask me quick interactive questions first."*
- `/faber-iam-least` — *"Run least-privilege iam policies, roles & oidc federation with real verified baselines."*
- `/faber-finops-tag` — *"Walk me through cloud cost allocation, tagging & idle-spend elimination step by step."*
