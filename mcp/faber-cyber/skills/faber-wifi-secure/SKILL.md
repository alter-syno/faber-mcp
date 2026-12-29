---
name: faber-wifi-secure
description: Secures home Wi-Fi routers with updated firmware, strong encryption, disabled WPS/UPnP, and isolated guest/IoT networks. Part of Faber Cyber (Security & Ops).
---

# Home Router, WPA3 & Guest-IoT Network Hardening (`faber-wifi-secure`)

> **Suite:** Faber Cyber · **Category:** Security & Ops · **Standards:** NIST SP 800-63B password/MFA guidance, FIDO2/WebAuthn passkeys, OWASP personal security hygiene, zero raw secret handling, defensive-only posture.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Secures home Wi-Fi routers with updated firmware, strong encryption, disabled WPS/UPnP, and isolated guest/IoT networks.

- **Target audience:** everyday people, families, freelancers, and small teams protecting their accounts, phones, Wi-Fi, and money from scams and breaches.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Home Router, WPA3 & Guest-IoT Network Hardening:
1. Router brand/model (or ISP fiber modem-router): ____
2. Devices connected (phones, laptops, smart TVs, cameras/IoT): ____
3. Whether guests frequently use Wi-Fi: ____
4. Current pain point or security concern: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Router brand/model (or ISP fiber modem-router) | Required before finalizing | Ask once if missing |
| 2 | Devices connected (phones, laptops, smart TVs, cameras/IoT) | Required before finalizing | Ask once if missing |
| 3 | Whether guests frequently use Wi-Fi | Required before finalizing | Ask once if missing |
| 4 | Current pain point or security concern | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **5 Core Router Fixes** | 1) Change default admin password, 2) Update router firmware, 3) Set **WPA3-Personal** (or WPA2-AES; never WEP/TKIP), 4) Disable **WPS** & remote WAN admin, 5) Put smart-home IoT & visitors on **Guest Network** | Verify online / official primary source when live |
| **DNS Hygiene** | Optional encrypted DNS (Cloudflare `1.1.1.1` / Quad9 `9.9.9.9`) for malware-domain filtering | Verify online / official primary source when live |
| **Verify Model UI** | Menu names vary by router firmware — mark exact menu paths `[VERIFY]` | Verify online / official primary source when live |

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

1. **Avoid:** Changing only the Wi-Fi password while leaving the router admin login as `admin/admin`.
2. **Avoid:** Leaving WPS PIN enabled or remote management open to the internet.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (5 Core Router Fixes) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Changing only the Wi-Fi password while leaving the router admin login as `admin/admin`).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Home Router, WPA3 & Guest-IoT Network Hardening — Summary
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
- **Related suite router:** Return to `faber-cyber` when the user's request shifts to another task inside Faber Cyber.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-wifi-secure` — *"Help me with home router, wpa3 & guest-iot network hardening. Ask me the quick interactive questions first."*
- `/faber-wifi-secure` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-wifi-secure` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
