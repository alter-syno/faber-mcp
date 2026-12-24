---
name: faber-wind
description: Tailwind CSS workflow helper. On non-framework projects, ALWAYS asks the user before using https://cdn.tailwindcss.com (never jsdelivr), and analyzes CSS files to convert simple rules to Tailwind while keeping complex animations and responsive configs in CSS. Use when the user types /faber-wind.
---

# Faber Wind

## What this does
Adds Tailwind to plain websites and turns simple CSS into Tailwind classes.

## How to ask
```
/faber-wind set up Tailwind
/faber-wind convert styles.css
```

## Words used here
| Word | Meaning |
|---|---|
| Utility class | A small class doing one thing, such as `p-4` |
| CDN | Loading a library from a web address |
| Breakpoint | A screen width where layout changes |

## Hard rules
1. On non-framework projects, ASK first: "Do you want to use `https://cdn.tailwindcss.com` for Tailwind?"
2. Never use jsDelivr.
3. Keep complex animations, pseudo-elements and complex media queries in CSS.
4. The page must look the same after conversion.

## Tools
These MCP tools belong to the `faber-wind` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `wind_detect_project` | Detects the framework and CSS files |
| `wind_generate_cdn_snippet` | Outputs the CDN tag; requires `userConfirmed: true` |
| `wind_analyze_css` | Separates convertible and keep-in-CSS rules |

## Steps
1. Detect the project type. Frameworks use their official Tailwind setup, not a CDN.
2. Ask about the CDN if it applies.
3. Analyze CSS and show the conversion plan. Wait.
4. Convert one file or component at a time.
5. Compare before and after at 360, 768 and 1440px.

## Important
`cdn.tailwindcss.com` is the older v3 Play CDN, meant for development only. For real users, recommend building CSS with the Tailwind CLI. Loading Tailwind also applies its base reset, which can change existing styles.

## Related
`code-basic`, `faber-qa-design`, `faber-clean-code`.

## Guide and examples
### Conversion table
| CSS | Tailwind |
|---|---|
| `display: flex` | `flex` |
| `justify-content: center` | `justify-center` |
| `align-items: center` | `items-center` |
| `padding: 1rem` | `p-4` |
| `margin-top: .5rem` | `mt-2` |
| `border-radius: .5rem` | `rounded-lg` |

### Example
Before: `.card { display:flex; padding:1rem; border-radius:.5rem }`
After: `<div class="flex p-4 rounded-lg">`
### Keep in CSS
`@keyframes`, `::before`, `::after`, complex selectors and media queries. Remove old CSS only when nothing else uses the class.

## Done when
- [ ] User approved the CDN
- [ ] Page looks the same
- [ ] No unused or double styling
- [ ] Production warning given

## Example report (format only, never copy the results)
```
Converted: 14 rules
Kept in CSS: 3 animations
Viewed: 360, 768, 1440px
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Classes do nothing | Script missing, or class names built from strings |
| Spacing changed | Tailwind's base reset; adjust explicitly |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
