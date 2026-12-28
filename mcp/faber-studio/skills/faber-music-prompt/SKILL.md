---
name: faber-music-prompt
description: Writes structured, realistic music prompts for Suno, Udio, or Lyria with genre, real instruments, BPM, key, vocal timbre, mix traits, and song structure tags.
---

# Faber Music Prompt
Read `references/rules.md`.

## Step 1 — Interactive Ask-First Gate (STOP and wait)
```text
Tool: [ Suno / Udio / Lyria / General ]
Use case: [ Background study/work / YouTube vlog / Game loop / Full song with vocals / Short jingle ]
Genre & real instrument focus: ____ (avoid generic "lo-fi beats")
Mood & energy (1–10): ____ · Target length: [ 30s / 60s / 2–3 min / Loop ]
Vocals: [ Instrumental / Warm male / Warm female / Whisper / Choir / Rap ]
Lyrics needed?: [ Yes — write original / No — instrumental / User provides ]
```

## Production Spec (Required in Every Output)
1. **Core Style Line (copy-paste):** exact sub-genre, **BPM range**, **musical key**, **time signature**, **3–5 real instruments** (e.g., *muted nylon guitar, upright bass, brushed snare, warm Rhodes*).
2. **Vocal & Mix Direction:** mic feel (dry intimate vs room reverb), dynamic arc, mastering character (*warm analog tape, wide stereo, uncluttered midrange* — no harsh brickwall clipping).
3. **Avoid / Exclude Tags:** e.g., *generic stock clap, shrill autotune, overly busy hi-hat rolls, sudden genre switch*.
4. **Structure Tags:** `[Intro]`, `[Verse 1]`, `[Chorus]`, `[Bridge]`, `[Outro]` with 1-line arrangement notes per section.
5. **If writing lyrics:** concrete everyday imagery only — zero banned clichés ("neon lights", "chasing dreams", "shadows fall"). Read syllables aloud mentally to match the BPM.
