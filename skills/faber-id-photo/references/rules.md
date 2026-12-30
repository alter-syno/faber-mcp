# Faber ID Photo — Routing, Identity-Lock & Verification Rules

## 1. Strict No-AI-Face / Pixel-Locked Real-Face Contract
Every skill in `faber-id-photo` operates under a hard **Real-Face Identity Lock**:
- Keep the subject's exact eyes, eyebrows, nose bridge, nostrils, lips, jawline, ears, skin tone, hair texture, and age untouched.
- Never apply unsolicited "beautification", face slimming, skin whitening, eye enlargement, or porcelain/wax AI smoothing.
- STRICTLY DO NOT regenerate, redraw, re-light, smooth, or beautify the user's real face/head pixels. Match the swapped coat/shirt's brightness, color temperature, shadow direction, and subtle camera grain TO the untouched real face (never re-light the face, which causes AI-slop face regeneration).
- Never let an image generator hallucinate garbled text, distorted emblems, or mismatched extra buttons on coats, ties, uniforms, or Barong embroidery.

## 2. Biometric & Agency Honesty Rule
- **Official passport & visa submissions** (US State Dept, Schengen VFS, UKVI, PH DFA, PRC, embassy portals) often **forbid digital attire swaps or heavy retouching**.
- Whenever the user states the photo is for a biometric passport or government visa, explicitly warn them about digital-manipulation bans, cite verified official dimensions, and mark any unverified local office rule with `[VERIFY]`.
- Never claim an AI-edited photo is "guaranteed to pass" an embassy biometric scanner.
- For **Philippine DFA ePassport**, explicitly remind the user that DFA captures photos live on-site (no printed photo needed; wear collared/sleeved attire, no glasses, no colored contacts, no heavy makeup or facial jewelry).

## 3. Flat Print-Ready Output Mandate
- Users rely on `faber-id-photo` for real photo printing and portal uploads.
- Always provide **flat, straight-on, aspect-locked deliverables** (exact `px`, `mm`, `in`, `300 DPI`, `sRGB`) and, when printing is mentioned, offer a **4R (`4×6 in`, `1200×1800 px` @ 300 DPI)** cut-sheet layout with faint `0.5 px` trim guides and `100% Actual Size` print instructions.
- Never substitute an angled desk mockup or photo-frame preview when a flat printable file is needed.

## 4. Interactive Q&A Gate Protocol
- Before generating the final prompt, spec, or layout, ask only the missing high-impact questions (maximum 3–4 compact questions).
- Present clear numbered options plus an optional free-text fill-in line (`Optional custom details: ____`) so users on Gemini, ChatGPT, Claude, or IDEs can click or type quickly.
- If the user already supplied all parameters or writes `"skip"` / `"use defaults"`, proceed immediately with clearly stated defaults.

## 5. Online Fact-Checking & Zero-Guessing Standard
- Before quoting any embassy, government agency, board exam (PRC, Civil Service), or university regalia specification, verify live official guidelines online.
- If live lookup is unavailable or a local branch varies, tag the specific requirement `[VERIFY]` and name the official source the user should check.
- Never invent pixel sizes, file-size limits, or dress-code rules from memory.

## 6. Anti-Slop Formatting Rules
- Start directly with the interactive questions (if inputs are missing) or the exact deliverables (if inputs are complete).
- Use tight tables for dimensions, color HEX codes, and print-sheet math.
- Keep AI image-edit prompts structured, concrete, and free of buzzwords ("hyperrealistic 8k masterpiece trending on artstation" is banned — use real photographic terms: `50-85 mm lens perspective, even softbox studio lighting, natural skin pores, matte worsted wool suiting, exact identity preserved`).

## 7. Multi-Agent Execution Compatibility
- **Image-Generation / Vision Chat Agents (Gemini, ChatGPT, Claude):** Output the verified spec table + copy-pasteable face-preserving edit prompt + direct generation instructions when the user attaches their portrait.
- **Local / Design Tool Workflows (Photoshop, Canva, GIMP, Affinity):** Provide exact canvas pixels, `300 DPI` setup, head-height guide percentages, and color-spill cleanup steps.
- **Batch / Print-Shop Workflows:** Include exact 4R tile coordinates (`x, y, w, h` at `300 DPI`) so users can assemble a cut sheet with zero scaling drift.

## 8. Pre-Delivery Verification Checklist
- [ ] Real face, skin tone, and proportions locked 100% unchanged?
- [ ] Exact target dimensions (`in`, `mm`, `px @ 300 DPI`, `sRGB`) verified?
- [ ] Attire collar/shoulders aligned naturally with zero ghost shirt or floating seam?
- [ ] Background color contrasts cleanly with both hair and clothing?
- [ ] Flat, straight-on saveable output (no unwanted 3D frame mockup)?
- [ ] Any agency/embassy/school rule checked online or tagged `[VERIFY]`?
