---
name: faber-net-home
description: Plans reliable router/AP placement, Cat6 cabling, channel widths, QoS, and IoT/guest VLAN isolation for homes and small offices. Part of Faber Hardware (Hardware).
---

# Home Wi-Fi, Mesh, Cabling & VLAN Plan (`faber-net-home`)

> **Suite:** Faber Hardware · **Category:** Hardware · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Apply real, fact-checked standards only — **never guess missing numbers, codes, prices, or safety limits.**

## 1. Mission & Non-Slop Standard
Plans reliable router/AP placement, Cat6 cabling, channel widths, QoS, and IoT/guest VLAN isolation for homes and small offices.

- **Target audience:** PC builders, electronics hobbyists, IoT makers, repair techs, and buyers comparing specs.
- **Style:** Direct, concrete, domain-accurate, zero filler prose, zero generic AI advice.
- **Fact-check mandate:** Verify model-specific specs, local laws/permits, prices, or safety thresholds against official manuals/sources whenever uncertain. Clearly mark any unverified figure as `[VERIFY]`.
- **Token optimization:** Lead with the answer/table/checklist; keep explanations tight, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets when available.
- **Plain chat fallback:** Present concise numbered options plus a blank fill-in line (`____`) so the user replies in one line.

```text
Quick setup for Home Wi-Fi, Mesh, Cabling & VLAN Plan:
1. Floor area & wall material (concrete/drywall): ____
2. ISP speed (Mbps down/up): ____
3. Device count & heavy apps (gaming/calls/4K): ____
4. Budget & wiring option (wired vs wireless mesh): ____
Depth: [ Quick checklist (recommended) / Full worked breakdown / Printable template ]
Any constraint or extra detail: ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Floor area & wall material (concrete/drywall) | Required before finalizing | Ask once if missing |
| 2 | ISP speed (Mbps down/up) | Required before finalizing | Ask once if missing |
| 3 | Device count & heavy apps (gaming/calls/4K) | Required before finalizing | Ask once if missing |
| 4 | Budget & wiring option (wired vs wireless mesh) | Required before finalizing | Ask once if missing |

## 4. Verified Domain Baselines & Formulas

| Metric / Rule | Real-World Baseline / Formula | Verification Note |
| :--- | :--- | :--- |
| **2.4 GHz Channels** | Use ONLY non-overlapping 1, 6, or 11 at 20 MHz width | Verify locally when critical |
| **5 GHz Channel Width** | 40–80 MHz for dense areas; avoid 160 MHz near radar (DFS) | Verify locally when critical |
| **Ethernet Run Limit** | Cat6 max 100 m (1 Gbps) · 55 m (10 Gbps) | Verify locally when critical |
| **AP Overlap Target** | Target −65 dBm minimum at edge rooms; roam at −67 dBm | Verify locally when critical |
| **VLAN Split** | Main (trusted) · IoT (isolated) · Guest (client-isolated) | Verify locally when critical |

## 5. Step-by-Step Execution Protocol

1. **Confirm context** — collect missing inputs via the Ask-First Q&A Gate (Section 2).
2. **Screen safety / blockers first** — surface critical red flags, incompatibilities, or legal/medical/structural limits immediately before optimizing convenience.
3. **Apply exact baselines** — compute numbers step by step using Section 4 formulas (show units on every value: °C/°F, mm/cm, W/Wh, m²/L, kg/g, ms, %).
4. **Separate facts from assumptions** — tag estimated or region-dependent figures clearly with `[ESTIMATE]` or `[VERIFY]`.
5. **Deliver structured output** — use compact Markdown tables and action checkboxes (no long narrative essays).
6. **Run self-check** — verify arithmetic, unit consistency, and Section 7 checklist before replying.
7. **Offer one crisp next step** — ask what single item the user wants to refine, calculate, or save next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Hiding the router inside a metal cabinet, behind a TV, or in a concrete corner drops 5 GHz range by half.
2. **Avoid:** Putting wireless mesh nodes right at the dead zone — place them halfway with a strong ≥−65 dBm backhaul.
3. **Avoid:** Leaving 2.4 GHz on 40 MHz width creates heavy neighbor interference and packet jitter.
4. **Avoid:** Forgetting to disable UPnP and remote WAN admin on consumer routers.

## 7. Pre-Answer Action Checklist

- [ ] Center primary router/AP elevated (1.5–2 m) away from microwaves and large mirrors.
- [ ] Hardwire PCs, consoles, and AP backhauls with Cat6 (pure copper, not CCA).
- [ ] Assign static DHCP reservations for printers, NAS, and servers.
- [ ] Enable WPA3-SAE (or WPA2-AES transition) and disable WPS.
- [ ] Test speed & jitter (Bufferbloat) wired vs Wi-Fi in each room.

## 8. Compact Output Template

```markdown
### Home Wi-Fi, Mesh, Cabling & VLAN Plan — Summary
- **Goal / Context:** <1 concise line>
- **Urgent Flags / Limits:** <None OR exact red flag>

### Key Numbers / Recommendations
| Item | Value / Action | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, legal, medical, structural, or licensed-trade risk:** Tell the user plainly when a licensed electrician, mechanic, vet, engineer, lawyer, doctor, or official agency must inspect or sign off.
- **Related suite router:** Return to `faber-hardware` when the user's request shifts to another task inside Faber Hardware.
- **Fact-check discipline:** If the user says *"tell me literally"* or asks for verification, switch to blunt fact-checked mode (`faber-literal`) — zero sugar-coating, exact sources or honest uncertainty.

## 10. Quick Prompt Examples
- `/faber-net-home` — *"Help me with home wi-fi, mesh, cabling & vlan plan. Ask me the quick questions first."*
- `/faber-net-home` — *"Audit my plan below using real baselines, flag traps, and give a tight action table."*
- `/faber-net-home` — *"Fact-check these numbers and mark anything that depends on my exact model or region."*
