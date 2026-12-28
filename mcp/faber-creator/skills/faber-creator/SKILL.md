---
name: faber-creator
description: Router for Faber Creator — picks the right script, caption, voice-editing, newsletter, blog, or content-calendar skill. Use when the request is in this area but the specific task is unclear.
---

# Faber Creator: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

| The user asks about | Skill |
|---|---|
| video script, TikTok, Reels, YouTube, podcast | `faber-script` |
| caption, hashtags, thread | `faber-caption` |
| make this sound like me, less robotic | `faber-edit-voice` |
| hooks, opening lines, titles | `faber-hook` |
| thumbnail idea or layout | `faber-thumbnail-brief` |
| newsletter, email to subscribers | `faber-newsletter` |
| blog post or outline | `faber-blog` |
| repurpose, turn a video or article into posts | `faber-repurpose` |
| content calendar, posting schedule | `faber-content-cal` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
