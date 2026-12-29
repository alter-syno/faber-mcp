# Faber Hobby (`faber-hobby`)

> **Everyday Suite · 11 Skills** (1 router + 10 specialists)
> Everyday leisure & personal fun: book/movie/boardgame pickers, DIY crafts, staycation weekends, beginner sports, 30-day skill plans, journaling prompts, local clubs, and doable bucket lists.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-hobby`](./skills/faber-hobby/SKILL.md) | Faber Hobby Router | Entry point that routes to the matching specialist skill |
| [`faber-book-pick`](./skills/faber-book-pick/SKILL.md) | Personalized Book Picker (Zero Generic Bestseller Slop) | Recommends 3–5 real, verified books tightly matched to your mood, pacing, and past favorites. |
| [`faber-movie-night`](./skills/faber-movie-night/SKILL.md) | Group & Family Movie Night Picker | Finds 3–5 real movies or mini-series that satisfy mixed group tastes, runtime caps, and content-rating boundaries. |
| [`faber-boardgame-pick`](./skills/faber-boardgame-pick/SKILL.md) | Board & Card Game Picker by Group, Age & Time | Matches real tabletop games to your exact player count, rules complexity, play time, and budget. |
| [`faber-diy-craft`](./skills/faber-diy-craft/SKILL.md) | Beginner Weekend DIY Craft & Upcycling Planner | Plans an achievable 2–4 hour craft or upcycling project with exact materials, tool list, safety notes, and step sequence. |
| [`faber-weekend-plan`](./skills/faber-weekend-plan/SKILL.md) | Low-Cost Weekend & Staycation Itinerary Builder | Designs a refreshing Saturday–Sunday plan (solo, couple, or family) matched to budget, energy, and local weather. |
| [`faber-sport-start`](./skills/faber-sport-start/SKILL.md) | Beginner Casual Sport Starter & First-Month Ramp-Up | Gives plain rules, minimal starter gear (no upsell), and a safe 4-week ramp-up for running, badminton, swimming, pickleball, cycling, etc. |
| [`faber-skill-30day`](./skills/faber-skill-30day/SKILL.md) | Realistic 30-Day Beginner Skill Plan | Turns any personal curiosity (touch-typing, sketching, chess, Rubik's cube, basic cooking, ukulele) into a concrete 30-day practice ladder. |
| [`faber-journal-prompt`](./skills/faber-journal-prompt/SKILL.md) | Non-Cliché Journaling & Memory-Keeping Prompts | Generates sharp, grounded reflection prompts for self-clarity, creative ideas, or capturing everyday family memories. |
| [`faber-club-start`](./skills/faber-club-start/SKILL.md) | Local Book Club, Run Group or Hobby Meetup Starter | Plans a low-stress, sustainable neighborhood or online hobby group (format, invite message, first-meetup agenda, zero drama). |
| [`faber-bucket-plan`](./skills/faber-bucket-plan/SKILL.md) | Doable Bucket-List & Year-Experiences Planner | Turns a vague 'someday' wishlist into 3 concrete, budgeted, calendar-scheduled experiences you will actually do this year. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-hobby`)
- **Local Installer:** Select `faber-hobby` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
