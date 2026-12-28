# Faber Music

<img src="./icons/logo.svg" alt="Faber Music" width="56" height="56" />

**Chord progressions, practice plans, song structure, lyric editing, mix checks, mastering prep, gig sheets, release rollouts, ear training, and budget studio buying.**

- **Category:** Music
- **Skills:** **11** (1 router `faber-music` + 10 specialist skills)
- **Scope:** Web-accessible & Local (all AI agents)
- **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
- **All-in-One Hub URL:** `https://fabermcp.vercel.app/mcp`
- **Scoped Suite URL:** `https://fabermcp.vercel.app/mcp/faber-music`

## Included Skills

| Skill | Focus | Remote MCP Endpoint |
| :--- | :--- | :--- |
| [`faber-music`](./skills/faber-music/SKILL.md) | Suite router | `https://fabermcp.vercel.app/mcp/faber-music` |
| [`faber-chord-prog`](./skills/faber-chord-prog/SKILL.md) | Chord Progressions, Keys & Modulations | `https://fabermcp.vercel.app/mcp/faber-chord-prog` |
| [`faber-practice-plan`](./skills/faber-practice-plan/SKILL.md) | Focused Instrument & Vocal Practice Plan | `https://fabermcp.vercel.app/mcp/faber-practice-plan` |
| [`faber-song-struct`](./skills/faber-song-struct/SKILL.md) | Song Arrangement & Energy Map | `https://fabermcp.vercel.app/mcp/faber-song-struct` |
| [`faber-lyric-edit`](./skills/faber-lyric-edit/SKILL.md) | Lyric Meter, Rhyme & Cliché Edit | `https://fabermcp.vercel.app/mcp/faber-lyric-edit` |
| [`faber-mix-check`](./skills/faber-mix-check/SKILL.md) | Mix Balance, EQ Masking & Loudness Check | `https://fabermcp.vercel.app/mcp/faber-mix-check` |
| [`faber-track-master`](./skills/faber-track-master/SKILL.md) | Pre-Master Headroom & Export Checklist | `https://fabermcp.vercel.app/mcp/faber-track-master` |
| [`faber-gig-prep`](./skills/faber-gig-prep/SKILL.md) | Setlist, Stage Plot & Soundcheck Sheet | `https://fabermcp.vercel.app/mcp/faber-gig-prep` |
| [`faber-release-roll`](./skills/faber-release-roll/SKILL.md) | 6-Week Music Single / EP Release Plan | `https://fabermcp.vercel.app/mcp/faber-release-roll` |
| [`faber-ear-train`](./skills/faber-ear-train/SKILL.md) | Interval, Chord & Rhythm Drill Generator | `https://fabermcp.vercel.app/mcp/faber-ear-train` |
| [`faber-studio-buy`](./skills/faber-studio-buy/SKILL.md) | Budget Home Studio Gear Buying Guide | `https://fabermcp.vercel.app/mcp/faber-studio-buy` |

## Quick Usage
- Paste `https://fabermcp.vercel.app/mcp` into **Claude Web**, **ChatGPT Web**, **Gemini Web**, or any local MCP client.
- Invoke `/faber-music` or any specialist skill directly (e.g. `/faber-chord-prog`).
- Every specialist skill includes **200+ lines** of structured, fact-checked, token-optimized instructions and rules with interactive Ask-First Q&A triggers.
