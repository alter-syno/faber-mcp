# Faber DevOps (`faber-devops`)

> **Security & Ops Suite · 11 Skills** (1 router + 10 specialists)
> Production ops & server troubleshooting: Linux diagnostics, Nginx configs, SSL/TLS, DNS debugging, cloud bill audits, incident runbooks, blameless postmortems, Kubernetes triage, SSH hardening, and systemd services.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-devops`](./skills/faber-devops/SKILL.md) | Faber DevOps Router | Entry point that routes to the matching specialist skill |
| [`faber-linux-diag`](./skills/faber-linux-diag/SKILL.md) | Linux CPU, RAM, Disk I/O, OOM & Process Triage | Gives fast, read-only diagnostic command sequences (USE method) to pinpoint runaway CPU, memory leaks, full inodes, or OOM kills. |
| [`faber-nginx-cfg`](./skills/faber-nginx-cfg/SKILL.md) | Production Nginx Reverse Proxy, WebSocket & Rate-Limit Config | Writes clean, tested Nginx server blocks with proper proxy headers, WebSocket upgrade, gzip/brotli, body limits, and rate limiting. |
| [`faber-ssl-tls`](./skills/faber-ssl-tls/SKILL.md) | SSL/TLS Certificate, Certbot ACME & Chain Debugger | Diagnoses expired certs, missing intermediates, mixed content, HSTS traps, and broken Certbot auto-renewals cleanly. |
| [`faber-dns-debug`](./skills/faber-dns-debug/SKILL.md) | DNS Record, Propagation & Email Auth (SPF/DKIM/DMARC) Debugger | Troubleshoots A/AAAA/CNAME/MX/TXT records, apex CNAME traps, TTL caching, and email deliverability failures. |
| [`faber-cloud-bill`](./skills/faber-cloud-bill/SKILL.md) | Cloud & Hosting Bill Shock & Idle-Resource Audit | Pinpoints surprise spend drivers (egress bandwidth, NAT gateways, unattached disks, idle previews, log ingestion, AI API spikes) across AWS/GCP/Render/Vercel/Cloudflare. |
| [`faber-incident-run`](./skills/faber-incident-run/SKILL.md) | Live Outage Triage, Comms & Rollback Runbook | Guides calm, structured incident response: mitigate first, communicate clearly, preserve evidence, and roll back cleanly. |
| [`faber-postmortem`](./skills/faber-postmortem/SKILL.md) | Blameless Incident Postmortem & Action-Item Writer | Turns incident timelines and logs into a crisp, blameless postmortem with 5-Whys root cause and concrete preventive owners. |
| [`faber-k8s-debug`](./skills/faber-k8s-debug/SKILL.md) | Kubernetes Pod, CrashLoop, OOMKilled & Ingress Triage | Gives exact read-only `kubectl` triage paths for `CrashLoopBackOff`, `ImagePullBackOff`, `Pending`, `OOMKilled`, and 502/503 Ingress errors. |
| [`faber-ssh-harden`](./skills/faber-ssh-harden/SKILL.md) | Linux SSH Hardening, Key Auth & Firewall Baseline | Secures Linux VPS SSH access cleanly with Ed25519 keys, disabled password/root login, fail2ban, and UFW/nftables — without locking yourself out. |
| [`faber-systemd-svc`](./skills/faber-systemd-svc/SKILL.md) | Clean `systemd` Service Unit, Restart & `journalctl` Setup | Writes reliable, least-privilege `systemd` unit files for Node, Bun, Python, Go, or Rust daemons with clean logging and graceful restarts. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-devops`)
- **Local Installer:** Select `faber-devops` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
