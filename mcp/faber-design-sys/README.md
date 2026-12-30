# Faber Design Sys (`faber-design-sys`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> UI design systems & tokens: token architecture, type scales, grid specs, component APIs, interaction state matrices, dark mode, icon grids, dev handoffs, system audits, and motion specs.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-design-sys`](./skills/faber-design-sys/SKILL.md) | Faber Design Sys Router | Entry point that routes to the matching specialist skill |
| [`faber-token-arch`](./skills/faber-token-arch/SKILL.md) | 3-Tier Design Token Architecture (Primitive → Semantic → Component) | Structures clean CSS variables / JSON design tokens so theming, dark mode, and brand updates take 1 edit instead of 400 hex find-replaces. |
| [`faber-type-scale`](./skills/faber-type-scale/SKILL.md) | Readable Modular Typography Scale & Line-Height Spec | Designs responsive heading/body/mono scales with readable line lengths (`45–75ch`), optical weights, and crisp mobile clamping. |
| [`faber-grid-spec`](./skills/faber-grid-spec/SKILL.md) | 4px/8px Spacing Scale & Responsive Breakpoint Grid | Establishes consistent padding, gaps, container max-widths, and column grids from 375px mobile to 1440px+ desktop. |
| [`faber-comp-api`](./skills/faber-comp-api/SKILL.md) | Clean, Composable UI Component Prop API Design | Designs intuitive React/Vue/Web-Component APIs (Button, Modal, Select, Tabs) with strict TypeScript types and zero boolean-prop explosion. |
| [`faber-state-matrix`](./skills/faber-state-matrix/SKILL.md) | Complete Interactive Component State Matrix Spec | Ensures every interactive control defines all 8 real-world states (Default, Hover, Focus-Visible, Active, Disabled, Loading, Empty, Error). |
| [`faber-dark-mode`](./skills/faber-dark-mode/SKILL.md) | True High-Contrast Dark Mode Design (Zero Pure-Black Halation) | Builds eye-friendly dark themes using elevated charcoal surfaces, subtle borders, desaturated accents, and verified WCAG contrast. |
| [`faber-icon-grid`](./skills/faber-icon-grid/SKILL.md) | Consistent SVG Icon System, Stroke Grid & Sizing Rules | Standardizes custom/library SVG icons (`24×24` viewBox, uniform stroke width, optical alignment, accessible labels) across an app. |
| [`faber-handoff-spec`](./skills/faber-handoff-spec/SKILL.md) | Zero-Ambiguity Figma-to-Code Engineering Handoff Spec | Packages design specs with exact token names, responsive behavior, overflow rules, copy edge cases, and interaction triggers. |
| [`faber-ds-audit`](./skills/faber-ds-audit/SKILL.md) | Design System Consistency & UI Debt Audit | Audits an existing app's buttons, modals, spacing, colors, and forms to consolidate duplicates into a tight component inventory. |
| [`faber-motion-spec`](./skills/faber-motion-spec/SKILL.md) | Purposeful UI Micro-Interaction & Motion Guidelines | Defines crisp easing curves, durations (`120–280ms`), GPU-only properties, and `prefers-reduced-motion` fallbacks for product UIs. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-design-sys`)
- **Local Installer:** Select `faber-design-sys` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
