---
name: faber-systemd-svc
description: Writes reliable, least-privilege `systemd` unit files for Node, Bun, Python, Go, or Rust daemons with clean logging and graceful restarts. Part of Faber DevOps (Security & Ops).
---

# Clean `systemd` Service Unit, Restart & `journalctl` Setup (`faber-systemd-svc`)

> **Suite:** Faber DevOps · **Category:** Security & Ops · **Standards:** Linux USE method (Utilization/Saturation/Errors), RFC 1035/7208/6376/7489 DNS & email auth, Mozilla SSL Config Generator modern TLS, CIS SSH hardening, blameless postmortems.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Writes reliable, least-privilege `systemd` unit files for Node, Bun, Python, Go, or Rust daemons with clean logging and graceful restarts.

- **Target audience:** developers, indie hackers, SREs, and sysadmins debugging Linux servers, Nginx, TLS, DNS, cloud bills, Kubernetes, SSH, and incidents safely.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Clean `systemd` Service Unit, Restart & `journalctl` Setup:
1. App binary/command, working directory, and runtime (Node / Bun / Python / Rust / Go): ____
2. Non-root service user & env file path: ____
3. Restart & memory/CPU limit requirements: ____
4. Startup dependencies (network, Postgres, Redis): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | App binary/command, working directory, and runtime (Node / Bun / Python / Rust / Go) | Required before finalizing | Ask once if missing |
| 2 | Non-root service user & env file path | Required before finalizing | Ask once if missing |
| 3 | Restart & memory/CPU limit requirements | Required before finalizing | Ask once if missing |
| 4 | Startup dependencies (network, Postgres, Redis) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Least Privilege** | Run as a dedicated non-root `User=` with `EnvironmentFile=` (`chmod 600`), never raw secrets inline in `.service` | Verify online / official primary source when live |
| **Safe Restart Loop** | Use `Restart=on-failure`, `RestartSec=5`, `StartLimitIntervalSec=60`, `StartLimitBurst=5` to prevent CPU spin loops | Verify online / official primary source when live |
| **Exact Reload Flow** | `systemctl daemon-reload` → `systemctl enable --now <svc>` → `systemctl status <svc>` → `journalctl -u <svc> -f` | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Putting raw API keys directly inside `/etc/systemd/system/app.service` (world-readable by default!).
2. **Avoid:** Forgetting `systemctl daemon-reload` after editing a unit file.
3. **Avoid:** Running web apps as `User=root` unnecessarily.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Least Privilege) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Putting raw API keys directly inside `/etc/systemd/system/app.service` (world-readable by ).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Clean `systemd` Service Unit, Restart & `journalctl` Setup — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-devops` when the user's request shifts to another task inside Faber DevOps.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-systemd-svc` — *"Help me with clean `systemd` service unit, restart & `journalctl` setup. Ask me the quick interactive questions first."*
- `/faber-systemd-svc` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-systemd-svc` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
