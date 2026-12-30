# Faber Cloud (`faber-cloud`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> Cloud infrastructure & FinOps: least-privilege IAM, VPC networking, S3/R2 bucket security, CDN caching, serverless limits, Terraform IaC, DR backups, observability, zero-trust, and cost tagging.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-cloud`](./skills/faber-cloud/SKILL.md) | Faber Cloud Router | Entry point that routes to the matching specialist skill |
| [`faber-iam-least`](./skills/faber-iam-least/SKILL.md) | Least-Privilege IAM Policies, Roles & OIDC Federation | Replaces wildcard `AdministratorAccess` and long-lived static cloud keys with scoped roles and short-lived GitHub/CI OIDC tokens. |
| [`faber-vpc-net`](./skills/faber-vpc-net/SKILL.md) | Clean VPC Subnetting, NAT Cost Control & Private Networking | Designs public/private subnets, security groups, and VPC endpoints without surprise NAT Gateway egress bills. |
| [`faber-s3-secure`](./skills/faber-s3-secure/SKILL.md) | Hardened Object Storage (S3 / R2 / GCS) & Presigned Uploads | Locks down public-access blocks, CORS, lifecycle expiry, and direct browser presigned uploads safely. |
| [`faber-edge-cdn`](./skills/faber-edge-cdn/SKILL.md) | CDN & Edge Caching Headers (`Cache-Control`, ETag & Purge) | Configures `s-maxage`, `stale-while-revalidate`, immutable hashed assets, and cache-key isolation without leaking private pages. |
| [`faber-serverless`](./skills/faber-serverless/SKILL.md) | Serverless Functions, Cold Starts & DB-Pool Architecture | Prevents connection-pool exhaustion, cold-start spikes, and runaway recursion in AWS Lambda, Cloudflare Workers, and Vercel Functions. |
| [`faber-iac-tf`](./skills/faber-iac-tf/SKILL.md) | Clean Terraform / OpenTofu State, Modules & Safe Plan/Apply | Structures remote state locking, environment separation, drift checks, and zero-surprise `plan` reviews. |
| [`faber-dr-backup`](./skills/faber-dr-backup/SKILL.md) | Tested Disaster Recovery (RPO / RTO) & Backup Playbook | Defines honest RPO/RTO targets, automated encrypted backups, cross-region copies, and quarterly restore drills. |
| [`faber-obs-stack`](./skills/faber-obs-stack/SKILL.md) | Pragmatic Observability: Structured Logs, Golden Signals & Alerts | Sets up JSON structured logs, latency/error/saturation dashboards, and low-noise actionable alerts without $2,000/mo observability bills. |
| [`faber-zero-trust`](./skills/faber-zero-trust/SKILL.md) | Zero-Trust Internal Access (Tailscale / Cloudflare Access / Bastion) | Eliminates exposed SSH port 22 and public admin panels using identity-aware proxies and private mesh VPNs. |
| [`faber-finops-tag`](./skills/faber-finops-tag/SKILL.md) | Cloud Cost Allocation, Tagging & Idle-Spend Elimination | Cuts 20–50% off monthly cloud bills with strict resource tagging, budget alerts, right-sizing, and non-prod auto-shutdown. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-cloud`)
- **Local Installer:** Select `faber-cloud` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
