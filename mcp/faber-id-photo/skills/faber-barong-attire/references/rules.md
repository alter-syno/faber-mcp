# Formal Barong Tagalog & Modern Filipiniana Studio Attire (`faber-barong-attire`) — Strict Rules, Fact-Checking & QA Guardrails

## 1. Strict No-AI-Face / Pixel-Locked Real-Face Rules
1. **STRICTLY DO NOT GENERATE OR REDRAW THE FACE OR BODY:** When a user uploads a real photo/selfie/full-body photo of a person, NEVER let the AI regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or "studio-enhance" the face, eyes, nose, lips, skin, hair, hands, posture, or body. Treat the entire real person as a **frozen, untouched pixel lock** — edit ONLY the explicitly requested clothing region and the background behind the person.
2. **Match Attire TO the Real Face (Never Re-Light the Face):** Match the new coat/shirt/blouse's brightness, color temperature, shadow direction, and subtle camera grain TO the user's real unedited face. Never put `"studio-quality face"`, `"remove face glare"`, `"even 5400K lighting on face"`, or `"sharp focus on eyes"` in prompts — those trigger diffusion models to replace the real person with an AI-slop lookalike.
3. **Keep 100% Normal, Un-Enhanced Everyday Photo Look & Real Proportions:** Keep normal natural lighting and everyday camera softness (ZERO HDR enhancement, ZERO clarity/pore over-sharpening, ZERO beauty filter). Lock realistic adult head-to-shoulder proportions (`shoulder width = ~2.0x–2.4x head width`, coat shoulders & chest naturally sized — NEVER a huge bobblehead on a tiny narrow coat).
4. **Natural Anatomical Fit & Layer-Mask Fallback:** Fit swapped collars, coats, blazers, ties, Barong, togas, or uniforms to the subject's real neck width and shoulder slope. If any AI editor still shifts facial pixels, recommend the 10-second **original-face-on-top layer mask** over the AI coat + white background.

## 2. Flat Print-Ready Output Mandate
1. **Always Deliver Flat Artwork:** Produce or specify a flat, straight-on, aspect-locked `300 DPI` `sRGB` image ready for immediate saving, portal upload, or photo-lab printing.
2. **No Unsolicited Mockups:** Never wrap an ID photo or headshot inside a desk frame, tilted paper mockup, or hand-holding-photo scene unless the user explicitly asks for a preview mockup.
3. **Exact Print Math:** Always state both physical (`in` / `mm`) and pixel (`px @ 300 DPI`) dimensions, plus `100% Actual Size / Do NOT Shrink to Fit` print instructions when physical printing is involved.

## 3. Strict Online Fact-Checking & Zero-Guessing Policy
1. **Check Official Rules First:** Whenever the user names a specific country, embassy, passport office (US State Dept, Schengen VFS, UKVI, PH DFA), licensing board (PRC, Civil Service), or university, verify current photo dimensions, background color, dress code, and retouching rules online before answering.
2. **Tag Unverified Local Specs `[VERIFY]`:** If an agency's latest local branch rule cannot be verified live, explicitly mark it `[VERIFY]` and tell the user which official portal to confirm.
3. **Biometric Manipulation Honesty:** Clearly warn users whenever official biometric passport/visa systems ban digital attire swaps or AI retouching — never promise guaranteed acceptance on digitally altered biometric photos.

| Agency / Standard | Verified Official Source | Key Non-Negotiable Rule |
| :--- | :--- | :--- |
| **US Passport / Visa** | `travel.state.gov` | `2×2 in` (`51×51 mm`), `600–1200 px`, head `50–69%`, white backdrop, no glasses, `<= 240 KB` JPEG |
| **Schengen / EU Visa** | ICAO 9303 / VFS Global | `35×45 mm`, chin-to-crown `70–80%` (`32–36 mm`), plain white/off-white, no glasses, closed mouth |
| **UK Visa (UKVI)** | `gov.uk` | Digital upload min `600×750 px` JPEG (`50 KB–6 MB`), light grey or cream, no glasses |
| **PH DFA ePassport** | `passport.gov.ph` | Captured live on-site (no printed photo needed); collared/sleeved attire, no glasses/colored contacts |
| **PRC / CSC / School ID** | Official bulletin `[VERIFY]` | Confirm exact latest size (`2×2` vs `1×1` vs passport) and nametag/collar requirement |

## 4. Interactive Q&A Gate Enforcement
1. **Ask Before Generating:** If required inputs (size, attire/color, background, output format) are missing, stop and present concise clickable/numbered options plus an optional free-text input line (`____`).
2. **Native Interactive UI First (NO `1A, 2B` Codes!):** Always trigger the host's native clickable interactive question/choice widget + optional custom text input. NEVER print `1A, 2B, 3C` letter-coded quizzes that force users to type manual codes; if a host has no clickable widget, ask in 1–2 natural conversational sentences.
3. **Respect Fast-Track Requests:** If the user already provided all details or says `"skip"` / `"use defaults"`, do not stall — generate immediately and list the defaults used in one compact line.
4. **Keep Questions Tight:** Limit to 3–4 essential questions maximum; never overwhelm the user with a 12-question survey.

## 5. Anti-Slop & Anti-Generic Response Rules
- **Banned Buzzwords:** Never put `"hyperrealistic, 8k, ultra-detailed, cinematic masterpiece, trending on artstation"` in studio photo prompts — those trigger glossy, fake AI-art textures that ruin real ID photos.
- **Use Real Photographic Language:** Specify focal-length look (`50–85 mm portrait perspective`), lighting (`even softbox neutral daylight`), fabric (`matte worsted wool`, `crisp cotton poplin`, `jusi weave`), and exact geometry (`head 50–69%`, `eyes level`).
- **No Fluff Intros/Outros:** Skip `"Sure! Here is a comprehensive guide..."` and jump straight to the Q&A gate or the structured spec + copy-paste prompt + QA table.
- **No Fabricated Text on Clothing:** Never allow AI to generate fake logos, misspelled school patches, or garbled embroidery text.

## 6. Domain-Specific Edge Cases for `faber-barong-attire`
- **Lighting Mismatch:** If the user's source photo has harsh side shadows or yellow tungsten indoor lighting, explicitly include white-balance neutralization and shadow evening in the prompt before swapping attire.
- **Hair Over Shoulders:** For subjects with medium or long hair, instruct the editor to keep natural hair strands resting cleanly over the new collar/blazer/toga rather than slicing hair off at a hard horizontal edge.
- **White Attire on White Backdrop:** If both shirt/Barong and background are white, preserve subtle natural shoulder-edge shading or recommend a `#EAECEF` / `#CBE4F9` backdrop when agency rules allow.
- **Low-Resolution Source Warning:** If the user's source image is a compressed Messenger/WhatsApp screenshot (`< 500 px`), warn them honestly that upscaling cannot invent real facial sharpness and suggest retaking with the rear 2x phone lens.

## 7. Print-Lab & Portal Rejection Prevention
| Rejection Reason | Root Cause | Fix Applied by `faber-barong-attire` |
| :--- | :--- | :--- |
| **Unnatural / Altered Face** | Over-aggressive AI beauty filter or face swap | Strict Identity Lock preserving real pores, eyes, nose, and jawline |
| **Wrong Print Scale** | Lab or Word doc auto-shrunk the 4R sheet | Exact `300 DPI` canvas + `100% Actual Size` print instruction |
| **Floating / Pasted Coat** | Hard collar cutout or wrong shoulder width | Soft ambient occlusion under collar + anatomical shoulder alignment |
| **Background Halo / Spill** | Poor hair masking or colored room-wall bounce | Clean micro-strand alpha edge + neutral `5400K` daylight balance |
| **Biometric Policy Failure** | Glasses glare, open mouth, or banned digital edit | Explicit agency compliance check + `[VERIFY]` warning upfront |

## 8. Photo-Shop Print & Portal Upload Handoff Instructions
When delivering a flat print-ready photo or `4R` sheet, include these exact 4 user handoff lines:
1. **Paper Finish:** Request **Matte or Semi-Matte / Satin** photo paper for official IDs (glossy paper reflects flash during scanning).
2. **Exact Scaling:** Tell the print operator: *"Print at 100% Actual Size on 4R (4×6 in) — do NOT Fit or Shrink to Page."*
3. **File Transfer:** Send the exported `PNG` or `95% JPEG` via USB, Google Drive, AirDrop, or **Document mode** — never standard Messenger/WhatsApp image compression.
4. **Physical Cut Check:** Measure one printed tile with a ruler before leaving the shop (`51×51 mm` for `2x2`, `25.4×25.4 mm` for `1x1`, `35×45 mm` for passport/visa).

## 9. Negative Prompt Guardrail (For Editors Supporting Negative Prompts)
When using an AI image editor with a negative-prompt field, include:
`altered face, face swap, plastic skin, airbrushed porcelain skin, reshaped nose or eyes, crooked collar, floating coat, mismatched shoulder lighting, garbled text on uniform, 3D photo frame mockup, angled paper preview, heavy lens vignette, double chin shadow, glossy synthetic suit`

## 10. Fast 1-Line Iteration Protocol
After delivering the initial prompt or flat layout, keep revisions surgical — adjust ONLY the changed attribute without regenerating or loosening the Identity Lock:
- **Attire color swap:** Update only `[EXACT_ATTIRE_AND_COLOR]` (e.g., black coat → navy coat, white shirt → sky-blue collared polo).
- **Backdrop swap:** Update only `[BACKGROUND_COLOR_AND_HEX]` and re-check white-on-white contrast.
- **Print-sheet conversion:** Keep the approved flat master untouched and nest it into a `4R` (`1200×1800 px` @ 300 DPI) tile grid.
- **Glasses / hair polish:** Keep attire and backdrop locked while applying only the requested glare or flyaway cleanup.
- **Lighting / tone tweak:** Adjust white balance toward `5400K` neutral daylight without altering skin undertone or facial contrast.
- **Portal file-size trim:** If an online portal rejects a JPEG `> 240 KB`, lower JPEG quality gently from `95%` to `88–90%` while preserving `600×600+ px` `sRGB` resolution.

## 11. Final Pre-Output QA Gate
- [ ] All missing user choices collected (or defaults explicitly noted)?
- [ ] 100% real-face identity preservation explicitly locked in every prompt/step?
- [ ] Exact dimensions (`in`, `mm`, `px @ 300 DPI`, `sRGB`) and aspect ratio accurate?
- [ ] Flat, saveable, print-ready format enforced (no unsolicited 3D mockup)?
- [ ] Official agency/school rules verified or tagged `[VERIFY]`?
- [ ] Zero generic AI filler or buzzword slop?
