# Faber Brain (`graph/`)

Interactive knowledge graph of **Faber MCP**, visualizing **all Markdown files** inside **`mcp/`** and **`skills/`** (`1,111` `.md` files · `1,817` links · `68,908` lines) centered around the **`Faber MCP`** hub node.

- **Live URL:** [https://faber-brain.vercel.app](https://faber-brain.vercel.app)
- **Zero-dependency Python 3 builder** (no `pip install`, no server required locally)
- **Portable relative paths:** scans `../mcp` and `../skills` only (works on Windows, macOS, Linux, and Vercel)

## Build Locally

```powershell
python graph/build.py --open
```

Then open `graph/index.html` directly in any browser.

## Features
- **Structure Presets:** `Obsidian Web` *(default)*, `Wide Nebula`, `Galaxy Sphere`, `Star Clusters`, `Community Hulls`, `Fine Mesh`.
- **Color Presets:** `Faber Ember` *(default: `#f3f2ee` / `#ff7b00` / `#ff0000`)*, `None (Mono)`, `Blue / Purple`, `Rainbow`, `Aurora`, `Solar Flare`, `Cyber`, `Deep Ocean`, and **`Custom…`** hex/color picker modal.
- **Settings (saved in `localStorage`):** `Line Opacity` (`15%` default), `Floating Dots`, `Starfield`, `Randomize Sizes`, `Feather Sphere` (`0%–250%`), `Graph Lines Shimmer` (neuron pulse), `Center Zoom`, `Hide Top Ranked`, `Disable Hover`, `Disable Click`.
- **Compact Navbar:** `Faber Brain` · `Search` · `Zoom` (`97%` desktop / `71%` mobile) · `Settings` · `i` Info modal · `⋮` kebab menu.
- **Full View:** Hides all controls and overlays, leaving only `Exit Full View` (or press `Esc`).
