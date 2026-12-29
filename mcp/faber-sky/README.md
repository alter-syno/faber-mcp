# Faber Sky (`faber-sky`)

> **Outdoors & Science Suite · 11 Skills** (1 router + 10 specialists)
> Sky, astronomy & weather literacy: Bortle stargazing, telescope buying, safe eclipse prep, cloud reading, tide/rip safety, heat index, radar/typhoon reading, astrophotography math, golden hour, and AQI air safety.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-sky`](./skills/faber-sky/SKILL.md) | Faber Sky Router | Entry point that routes to the matching specialist skill |
| [`faber-night-sky`](./skills/faber-night-sky/SKILL.md) | Bortle-Matched Naked-Eye & Binocular Stargazing Plan | Plans realistic stargazing targets matched to your actual light-pollution level, moon phase, and gear. |
| [`faber-telescope-pick`](./skills/faber-telescope-pick/SKILL.md) | Honest Beginner Telescope & Mount Buyer's Guide | Steers beginners away from wobbly '675× magnification!' department-store traps toward real aperture and rock-solid mounts. |
| [`faber-eclipse-plan`](./skills/faber-eclipse-plan/SKILL.md) | Safe Solar & Lunar Eclipse Viewing & Timing Guide | Provides strict ISO 12312-2 eye-safety rules, pinhole projection alternatives, and exact timing checklists for solar and lunar eclipses. |
| [`faber-cloud-read`](./skills/faber-cloud-read/SKILL.md) | Practical Cloud Identification & Local Weather Shift Guide | Helps read cloud families (cumulonimbus, cirrus, altocumulus, shelf clouds) and wind/pressure cues to spot incoming rain or squalls. |
| [`faber-tide-plan`](./skills/faber-tide-plan/SKILL.md) | Tide Chart Reading & Beach Rip-Current Safety Guide | Decodes tide tables, spring/neap tidal ranges, and rip-current survival rules for swimmers, tide-poolers, and coastal boaters. |
| [`faber-heat-index`](./skills/faber-heat-index/SKILL.md) | Heat Index, Wet-Bulb & Outdoor Heat-Safety Planner | Calculates practical heat-stress risk from temperature + humidity and sets hydration, shade, and work/exercise cutoffs. |
| [`faber-rain-radar`](./skills/faber-rain-radar/SKILL.md) | Doppler Radar, Typhoon Cone & Flood-Alert Interpreter | Explains what Doppler reflectivity colors, typhoon 'cone of uncertainty', and official rainfall color advisories actually mean. |
| [`faber-astro-photo`](./skills/faber-astro-photo/SKILL.md) | Phone & DSLR Night-Sky / Milky Way Settings Guide | Calculates sharp star shutter speeds (NPF / 500 rule), ISO, focus, and stacking workflow for phones and mirrorless/DSLR cameras. |
| [`faber-sunrise-golden`](./skills/faber-sunrise-golden/SKILL.md) | Golden Hour, Blue Hour & Sun-Angle Shoot Planner | Plans exact arrival windows, sun direction (front/side/backlight), and twilight stages for outdoor photography, hikes, or events. |
| [`faber-aqi-plan`](./skills/faber-aqi-plan/SKILL.md) | AQI / PM2.5 Air Quality, Mask & Indoor Filtration Guide | Translates live AQI/PM2.5 numbers into clear outdoor activity adjustments, real mask ratings (N95/KF94), and HEPA purifier sizing. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-sky`)
- **Local Installer:** Select `faber-sky` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
