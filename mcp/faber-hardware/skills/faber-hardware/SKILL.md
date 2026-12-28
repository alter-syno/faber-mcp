---
name: faber-hardware
description: Router for Faber Hardware — picks the right specialist skill across pc building, diagnostics, arduino/esp32 wiring, solar/ups sizing, home networking, 3d printing, and soldering.
---

# Faber Hardware (Router)

> **Category:** Hardware · **10 specialist skills** · **Standards:** ATX 3.0/3.1, JEDEC DDR4/DDR5, IEEE 802.3/802.11ax, NEC 80% continuous load rule, IPC-J-STD-001 soldering basics.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Balanced PC Build & Bottleneck Audit | `faber-pc-parts` | Checks CPU, GPU, PSU, RAM, motherboard, cooling, and case compatibility with real wattage headroom and bottleneck checks |
| PC No-POST, BSOD & Thermal Diagnostics | `faber-pc-diag` | Isolates No-POST, random shutdowns, BSOD stop codes, throttling, and PSU faults step by step using swap/strip testing |
| Arduino Safe Pinout & Wiring Guide | `faber-arduino-wire` | Designs safe Arduino Uno/Nano/Mega breadboard wiring with resistor math, voltage dividers, flyback diodes, and current budgets |
| ESP32 Wi-Fi, MQTT & Deep-Sleep Design | `faber-esp32-iot` | Plans reliable ESP32/ESP32-S3/C3 IoT sensor nodes with strapping-pin safety, ADC2 Wi-Fi conflicts, MQTT topics, and battery life math |
| Off-Grid Solar, Battery & Inverter Sizing | `faber-solar-size` | Calculates daily Wh load, solar panel array wattage, MPPT charge controller rating, battery bank Ah/Wh, and pure-sine inverter sizing |
| Home Wi-Fi, Mesh, Cabling & VLAN Plan | `faber-net-home` | Plans reliable router/AP placement, Cat6 cabling, channel widths, QoS, and IoT/guest VLAN isolation for homes and small offices |
| FDM 3D Print Defect & Slicer Fixes | `faber-3dprint-fix` | Diagnoses stringing, warping, layer shifts, elephants foot, z-banding, and under-extrusion with concrete slicer & hardware adjustments |
| PCB Soldering, Rework & Cold-Joint Fix | `faber-solder-guide` | Guides clean through-hole and SMD soldering, flux selection, iron temperatures, desoldering, and continuity/short checks |
| UPS Wattage, VA & Runtime Sizing | `faber-ups-calc` | Sizes standby/line-interactive/online UPS units for PCs, routers, servers, and medical/home gear with true-watt and PF math |
| Laptop, Phone & Monitor Spec Comparison | `faber-device-buy` | Compares tech purchases objectively by real-world bottlenecks (RAM, SSD, panel, battery, repairability, thermals) rather than marketing numbers |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Hardware task do you need?: [ Balanced / PC / Arduino / ESP32 / Off-Grid / Home / FDM / PCB / UPS / Laptop, ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
