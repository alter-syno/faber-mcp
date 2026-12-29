---
name: faber-wifi-qr
description: Formats standards-compliant `WIFI:` QR strings with exact special-character escaping and guest-network security checks. Part of Faber QR (Utilities).
---

# Wi-Fi Guest Access QR Payload & Print Card Builder (`faber-wifi-qr`)

> **Suite:** Faber QR · **Category:** Utilities · **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Formats standards-compliant `WIFI:` QR strings with exact special-character escaping and guest-network security checks.

- **Target audience:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Wi-Fi Guest Access QR Payload & Print Card Builder:
1. Network SSID (exact case-sensitive name): ____
2. Security type (WPA / WPA2 / WPA3 -> `WPA`, WEP -> `WEP`, Open -> `nopass`): ____
3. Hidden SSID? (true / false): ____
4. Output format (payload string + printable sign / SVG generator command): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Network SSID (exact case-sensitive name) | Required before finalizing | Ask once if missing |
| 2 | Security type (WPA / WPA2 / WPA3 -> `WPA`, WEP -> `WEP`, Open -> `nopass`) | Required before finalizing | Ask once if missing |
| 3 | Hidden SSID? (true / false) | Required before finalizing | Ask once if missing |
| 4 | Output format (payload string + printable sign / SVG generator command) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **ZXing Wi-Fi Syntax** | `WIFI:T:WPA;S:<escaped_ssid>;P:<escaped_pass>;H:<true|false>;;` (double semicolon terminator) | Verify online / official docs when version-sensitive |
| **Mandatory Escaping** | Escape `\`, `;`, `,`, `"`, and `:` with a leading backslash `\` inside `S:` and `P:` | Verify online / official docs when version-sensitive |
| **Guest Isolation** | Recommend a dedicated Guest VLAN / client-isolation SSID rather than sharing the primary LAN/router admin password | Verify online / official docs when version-sensitive |
| **Password Hygiene** | Never ask the user to paste a live production password into public/shared chats — support `[PASSWORD_HERE]` placeholder | Verify online / official docs when version-sensitive |
| **WPA3 Note** | Both WPA2 and WPA3-Personal use `T:WPA;` in the QR URI for iOS/Android compatibility | Verify online / official docs when version-sensitive |

## 5. Step-by-Step Execution Protocol

1. **Collect missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with optional free-text input.
2. **Fact-check online first** — verify any version-dependent CLI flag, platform quota, RFC rule, or standard before writing commands or claims.
3. **Screen safety & data-loss risks first** — surface destructive operations, secret-exposure risks, or irreversible steps before convenience optimizations.
4. **Apply exact baselines** — follow Section 4 standards strictly; show exact units, paths, formulas, and dry-run previews.
5. **Separate verified facts from assumptions** — label assumptions `[ESTIMATE]` and unverified external limits `[VERIFY]`.
6. **Deliver compact, usable output** — prefer tables, ready-to-paste templates, and dry-run commands over long narrative essays.
7. **Self-audit before replying** — run every item in Section 7 and verify zero generic AI filler.
8. **Offer one crisp next step** — ask what single item the user wants to execute, refine, or verify next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Forgetting to escape semicolons `;`, colons `:`, or backslashes `\` in Wi-Fi passwords (breaks iOS/Android join).
2. **Avoid:** Writing `T:WPA2` or `T:WPA3` instead of `T:WPA` (fails on several Android/iOS parsers).
3. **Avoid:** Leaving off the trailing double semicolon `;;`.
4. **Avoid:** Printing the main home/office Wi-Fi password on a café wall instead of an isolated Guest SSID.

## 7. Pre-Answer Action Checklist

- [ ] Verify `T:WPA`, `T:WEP`, or `T:nopass` token accuracy.
- [ ] Escape all `\ ; , " :` characters in SSID and password.
- [ ] Include `H:true;` only when SSID is hidden; terminate with `;;`.
- [ ] Remind user to use Guest SSID with client isolation for public spaces.
- [ ] Keep live passwords masked or placeholder-based if requested.

## 8. Compact Output Template

```markdown
### Wi-Fi Guest Access QR Payload & Print Card Builder — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Risk Flags:** <None OR exact blocker>

### Action Plan / Table
| Item | Exact Value / Command / Rule | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification / dry-run step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Destructive or irreversible changes:** Always require an explicit dry-run preview and clear user confirmation before deleting, overwriting, or publishing.
- **Related suite router:** Return to `faber-qr` when the user's request shifts to another task inside Faber QR.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-wifi-qr` — *"Help me with wi-fi guest access qr payload & print card builder. Ask me the quick interactive questions first."*
- `/faber-wifi-qr` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-wifi-qr` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
