# Faber PC Help (`faber-pc-help`)

> **Non-Tech Guides Suite · 11 Skills** (1 router + 10 specialists)
> Plain-English Windows & Mac help: slow laptops, offline printers, Wi-Fi fixes, finding downloads, safe updates, TV/projector screens, Zoom/Meet audio, fake virus popups, USB drives, and simple laptop buying.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-pc-help`](./skills/faber-pc-help/SKILL.md) | Faber PC Help Router | Entry point that routes to the matching specialist skill |
| [`faber-pc-slow`](./skills/faber-pc-slow/SKILL.md) | Plain-English Fix for a Slow, Freezing Laptop | Fixes sluggish Windows/Mac laptops using 5 safe built-in checks (real Restart, Startup apps, full disk, browser tabs) with zero scary commands. |
| [`faber-pc-printer`](./skills/faber-pc-printer/SKILL.md) | Fix 'Printer Offline', Wi-Fi Setup & Scanning to PDF | Solves the #1 household tech headache (printer showing offline, stuck print queue, wrong Wi-Fi band, scanning) step-by-step. |
| [`faber-pc-wifi`](./skills/faber-pc-wifi/SKILL.md) | Fix 'Connected, No Internet' & Slow Home Wi-Fi | Walks through the exact modem-then-router restart order, quick isolation test (one device vs whole house), and dead-zone fixes. |
| [`faber-pc-files`](./skills/faber-pc-files/SKILL.md) | Find Missing Downloads, Unzip Folders & Copy to USB | Explains simply where downloaded files land, how to extract `.zip` folders properly, and how to move files without losing them. |
| [`faber-pc-update`](./skills/faber-pc-update/SKILL.md) | Safe Windows & Mac Update Guide (Zero Lost Work) | Shows how to schedule updates at night, save open work cleanly, and handle an update that seems stuck without hard-killing the PC. |
| [`faber-pc-screen`](./skills/faber-pc-screen/SKILL.md) | Connect Laptop to TV, Projector or 2nd Monitor Easily | Guides HDMI/USB-C connections, Duplicate vs Extend switching, audio-to-TV routing, and fixing tiny or blurry text. |
| [`faber-pc-zoom`](./skills/faber-pc-zoom/SKILL.md) | 5-Minute Pre-Call Fix for Zoom, Google Meet & Teams | Fixes 'no mic', 'black camera', 'echo', and 'wrong screen shared' fast right before an important video call. |
| [`faber-pc-popup`](./skills/faber-pc-popup/SKILL.md) | Close Fake 'YOUR PC HAS 5 VIRUSES!' Scare Popups Safely | Calms panic and shows exact keyboard shortcuts to close fullscreen browser scam popups without calling fake tech-support numbers. |
| [`faber-pc-usb`](./skills/faber-pc-usb/SKILL.md) | Safe USB Flash Drive Eject, Format & Recycle Bin Recovery | Protects flash drives from corruption, explains `exFAT` for Mac+Windows sharing, and recovers accidentally deleted files. |
| [`faber-pc-buy-simple`](./skills/faber-pc-buy-simple/SKILL.md) | Plain-English School & Work Laptop Buyer's Guide | Translates confusing CPU/RAM/SSD specs into 4 simple checkpoints so non-techy buyers don't get stuck with a sluggish bargain laptop. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-pc-help`)
- **Local Installer:** Select `faber-pc-help` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
