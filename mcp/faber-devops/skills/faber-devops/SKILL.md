---
name: faber-devops
description: Entry point and router for Faber DevOps (10 specialist skills) — Production ops & server troubleshooting: Linux diagnostics, Nginx configs, SSL/TLS, DNS debugging, cloud bill audits, incident runbooks, blameless postmortems, Kubernetes triage, SSH hardening, and systemd services.
---

# Faber DevOps Router (`faber-devops`)

> **Category:** Security & Ops · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Linux USE method (Utilization/Saturation/Errors), RFC 1035/7208/6376/7489 DNS & email auth, Mozilla SSL Config Generator modern TLS, CIS SSH hardening, blameless postmortems.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Production ops & server troubleshooting: Linux diagnostics, Nginx configs, SSL/TLS, DNS debugging, cloud bill audits, incident runbooks, blameless postmortems, Kubernetes triage, SSH hardening, and systemd services.

- **Built for:** developers, indie hackers, SREs, and sysadmins debugging Linux servers, Nginx, TLS, DNS, cloud bills, Kubernetes, SSH, and incidents safely.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-linux-diag` | Linux CPU, RAM, Disk I/O, OOM & Process Triage | Gives fast, read-only diagnostic command sequences (USE method) to pinpoint runaway CPU, memory leaks, full inodes, or OOM kills. |
| `faber-nginx-cfg` | Production Nginx Reverse Proxy, WebSocket & Rate-Limit Config | Writes clean, tested Nginx server blocks with proper proxy headers, WebSocket upgrade, gzip/brotli, body limits, and rate limiting. |
| `faber-ssl-tls` | SSL/TLS Certificate, Certbot ACME & Chain Debugger | Diagnoses expired certs, missing intermediates, mixed content, HSTS traps, and broken Certbot auto-renewals cleanly. |
| `faber-dns-debug` | DNS Record, Propagation & Email Auth (SPF/DKIM/DMARC) Debugger | Troubleshoots A/AAAA/CNAME/MX/TXT records, apex CNAME traps, TTL caching, and email deliverability failures. |
| `faber-cloud-bill` | Cloud & Hosting Bill Shock & Idle-Resource Audit | Pinpoints surprise spend drivers (egress bandwidth, NAT gateways, unattached disks, idle previews, log ingestion, AI API spikes) across AWS/GCP/Render/Vercel/Cloudflare. |
| `faber-incident-run` | Live Outage Triage, Comms & Rollback Runbook | Guides calm, structured incident response: mitigate first, communicate clearly, preserve evidence, and roll back cleanly. |
| `faber-postmortem` | Blameless Incident Postmortem & Action-Item Writer | Turns incident timelines and logs into a crisp, blameless postmortem with 5-Whys root cause and concrete preventive owners. |
| `faber-k8s-debug` | Kubernetes Pod, CrashLoop, OOMKilled & Ingress Triage | Gives exact read-only `kubectl` triage paths for `CrashLoopBackOff`, `ImagePullBackOff`, `Pending`, `OOMKilled`, and 502/503 Ingress errors. |
| `faber-ssh-harden` | Linux SSH Hardening, Key Auth & Firewall Baseline | Secures Linux VPS SSH access cleanly with Ed25519 keys, disabled password/root login, fail2ban, and UFW/nftables — without locking yourself out. |
| `faber-systemd-svc` | Clean `systemd` Service Unit, Restart & `journalctl` Setup | Writes reliable, least-privilege `systemd` unit files for Node, Bun, Python, Go, or Rust daemons with clean logging and graceful restarts. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-devops` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber DevOps task do you need?
1. `faber-linux-diag` — Linux CPU, RAM, Disk I/O, OOM & Process Triage
2. `faber-nginx-cfg` — Production Nginx Reverse Proxy, WebSocket & Rate-Limit Config
3. `faber-ssl-tls` — SSL/TLS Certificate, Certbot ACME & Chain Debugger
4. `faber-dns-debug` — DNS Record, Propagation & Email Auth (SPF/DKIM/DMARC) Debugger
5. `faber-cloud-bill` — Cloud & Hosting Bill Shock & Idle-Resource Audit
6. `faber-incident-run` — Live Outage Triage, Comms & Rollback Runbook
7. `faber-postmortem` — Blameless Incident Postmortem & Action-Item Writer
8. `faber-k8s-debug` — Kubernetes Pod, CrashLoop, OOMKilled & Ingress Triage
9. `faber-ssh-harden` — Linux SSH Hardening, Key Auth & Firewall Baseline
10. `faber-systemd-svc` — Clean `systemd` Service Unit, Restart & `journalctl` Setup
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
- `/faber-devops` — *"Help me choose the right Faber DevOps skill. Ask me quick interactive questions first."*
- `/faber-linux-diag` — *"Run linux cpu, ram, disk i/o, oom & process triage with real verified baselines."*
- `/faber-systemd-svc` — *"Walk me through clean `systemd` service unit, restart & `journalctl` setup step by step."*
