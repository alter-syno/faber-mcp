# Faber Host (`faber-host`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Calm home entertaining: make-ahead dinner menus, table setups, 15-min guest rooms, drink/ice math, natural icebreakers, allergy-safe hosting, kitchen countdowns, overnight guides, playlists, and 20-min cleanups.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-host`](./skills/faber-host/SKILL.md) | Faber Host Router | Entry point that routes to the matching specialist skill |
| [`faber-dinner-menu`](./skills/faber-dinner-menu/SKILL.md) | Make-Ahead Stress-Free Dinner Party Menu Planner | Designs a cohesive menu where 80% is prepped ahead so you actually sit and talk with your guests instead of sweating at the stove. |
| [`faber-table-set`](./skills/faber-table-set/SKILL.md) | Casual, Buffet & Formal Table Layout & Flow Guide | Plans seating space, serving-dish placement, and buffet traffic flow so guests don't bottle-neck in small dining rooms. |
| [`faber-guest-room`](./skills/faber-guest-room/SKILL.md) | 15-Minute Spare-Room & Guest Bathroom Prep | Covers the tiny high-comfort details that make overnight guests feel genuinely welcomed without hotel extravagance. |
| [`faber-drink-calc`](./skills/faber-drink-calc/SKILL.md) | Exact Party Ice, Water, Coffee & Drink Calculator | Calculates realistic non-alcoholic and alcoholic drink + ice totals by guest count, weather, and party hours. |
| [`faber-icebreaker`](./skills/faber-icebreaker/SKILL.md) | Natural, Zero-Cringe Group Conversation Starters | Gives warm, low-pressure hosting prompts and light games that help mixed friend/family groups click naturally. |
| [`faber-allergy-host`](./skills/faber-allergy-host/SKILL.md) | Safe Allergy, Vegetarian & Halal Guest Hosting Guide | Prevents accidental cross-contact and ensures every guest eats well without feeling like a burden. |
| [`faber-prep-countdown`](./skills/faber-prep-countdown/SKILL.md) | T-48h to T-0 Kitchen & Hosting Countdown Schedule | Works backward from dinner time so chopping, marinating, chilling drinks, and oven dishes finish smoothly on time. |
| [`faber-overnight-host`](./skills/faber-overnight-host/SKILL.md) | Friendly Overnight Guest Welcome Note & Local Guide | Creates a warm 1-page welcome card with Wi-Fi, shower/AC quirks, morning coffee/breakfast setup, and nearby food/transit tips. |
| [`faber-party-playlist`](./skills/faber-party-playlist/SKILL.md) | Energy-Arc Dinner & Party Music Flow Planner | Designs a 3-phase music energy curve (arrival warm-up → conversation-friendly dinner → upbeat late evening) without overpowering talk. |
| [`faber-cleanup-fast`](./skills/faber-cleanup-fast/SKILL.md) | 20-Minute Post-Party Reset & Leftover Handoff | Breaks post-party cleanup into a painless 20-minute night-of reset (food safety + soak) and 10-minute morning finish. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-host`)
- **Local Installer:** Select `faber-host` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
