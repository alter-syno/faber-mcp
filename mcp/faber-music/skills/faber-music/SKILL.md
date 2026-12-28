---
name: faber-music
description: Router for Faber Music — picks the right specialist skill across chord progressions, practice plans, song structure, lyric editing, mix checks, mastering prep, gig sheets, release rollouts, ear training, and budget studio buying.
---

# Faber Music (Router)

> **Category:** Music · **10 specialist skills** · **Standards:** Streaming loudness norms (−14 LUFS Spotify/YouTube, −16 LUFS Apple Music, −1 dBTP true peak), EBU R128 broadcast basics, ISRC/metadata prep.
> Read `references/rules.md` first. Route cleanly to **ONE** specialist skill below instead of giving a generic overview.

## Available Skills

| Task / Goal | Skill | What It Delivers |
| :--- | :--- | :--- |
| Chord Progressions, Keys & Modulations | `faber-chord-prog` | Builds expressive diatonic, modal, jazz/pop, and borrowed chord progressions with Roman numerals, smooth voice-leading, and key-change pivots |
| Focused Instrument & Vocal Practice Plan | `faber-practice-plan` | Designs structured 20, 45, or 60-minute practice sessions mixing warmup, technique, repertoire chunks, ear/rhythm, and fun play |
| Song Arrangement & Energy Map | `faber-song-struct` | Maps compelling song sections (Intro/Verse/Pre/Chorus/Bridge/Outro), bar counts, instrumentation drops, and contrast so tracks stay engaging |
| Lyric Meter, Rhyme & Cliché Edit | `faber-lyric-edit` | Sharpens draft lyrics for singable syllable stress, concrete imagery, rhyme variety, and cliché removal — preserving the writer's real voice |
| Mix Balance, EQ Masking & Loudness Check | `faber-mix-check` | Audits rough/final mixes for vocal clarity, low-end mud, EQ masking, stereo width, mono compatibility, harsh sibilance, and streaming loudness |
| Pre-Master Headroom & Export Checklist | `faber-track-master` | Prepares clean, clip-free stems/mixes for mastering AND verifies final release export specs (WAV, sample rate, bit depth, fades, metadata, ISRC) |
| Setlist, Stage Plot & Soundcheck Sheet | `faber-gig-prep` | Creates a venue-ready one-page stage plot, input list, monitor needs, and energy-paced setlist for solo artists, worship teams, or full bands |
| 6-Week Music Single / EP Release Plan | `faber-release-roll` | Builds a realistic independent release timeline covering distributor upload, editorial playlist pitching, ISRC/splits, assets, and post-release promo |
| Interval, Chord & Rhythm Drill Generator | `faber-ear-train` | Creates bite-sized progressive ear-training exercises for intervals, major/minor/7th chords, scale degrees, and rhythm subdivisions |
| Budget Home Studio Gear Buying Guide | `faber-studio-buy` | Recommends balanced home-recording starter setups (mic, interface, headphones, stand, acoustic treatment) matched to voice/instrument and room noise |

## Interactive Ask-First Gate (ALL AI Agents)
If the user's request could match more than one skill, **STOP and ask ONCE** using interactive choices (clickable buttons in Gemini/Claude/ChatGPT when supported, or numbered options + `____` in plain chat):

```text
Which Faber Music task do you need?: [ Chord / Focused / Song / Lyric / Mix / Pre-Master / Setlist, / 6-Week / Interval, / Budget ]
Key details / context (optional): ____
Preferred output: [ Quick checklist / Full breakdown / Printable log ]
```

## Routing Rules
1. Pick the single closest specialist skill from the table above and load its `SKILL.md` + `references/rules.md`.
2. If the task clearly combines two steps (e.g. scope + quote check), run them sequentially in clear sections.
3. Never invent domain numbers, laws, prices, or safety limits — follow the specialist skill's `[VERIFY]` rules.
4. Keep responses tight, structured, non-slop, and ending with one clear next step.
