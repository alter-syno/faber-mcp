# Faber Apparel (`faber-apparel`)

> **Creative & Media Suite · 11 Skills** (1 router + 10 specialists)
> Custom clothing & jerseys: full-sublimation jersey specs, DTF vs screen/sublimation/embroidery, size grading, fabric picks, heat-press settings, exact placement, embroidery prep, team rosters, QC, and merch drops.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-apparel`](./skills/faber-apparel/SKILL.md) | Faber Apparel Router | Entry point that routes to the matching specialist skill |
| [`faber-jersey-spec`](./skills/faber-jersey-spec/SKILL.md) | Full-Sublimation Basketball, Volleyball & Esports Jersey Spec | Sets up flat 2D front/back/side-panel/shorts sublimation templates with regulation number sizing, player rosters, and seam allowances. |
| [`faber-dtf-screen`](./skills/faber-dtf-screen/SKILL.md) | Apparel Print Method Selector (DTF / Sublimation / Screen / HTV / Embroidery) | Matches the exact best printing technique to fabric type, shirt color, design colors, quantity, and wash durability. |
| [`faber-shirt-size`](./skills/faber-shirt-size/SKILL.md) | Asian / US / EU Apparel Size-Chart Grading & Team Order Sheet | Standardizes unisex, ladies-cut, and kids width × length measurements (`±1–2 cm` tolerance) so teams stop ordering wrong sizes. |
| [`faber-fabric-pick`](./skills/faber-fabric-pick/SKILL.md) | Garment Fabric Selector (Cotton, CVC, Drifit, Polydex & Fleece) | Picks the right GSM fabric weight and fiber blend for tropical heat, sports, corporate polos, or heavyweight streetwear. |
| [`faber-heat-press`](./skills/faber-heat-press/SKILL.md) | Heat-Press Temp, Time, Pressure & Peel Reference Guide | Gives clean starting baselines for DTF, Sublimation, and HTV Vinyl with mandatory pre-press moisture removal and test-press safety (`[VERIFY]`). |
| [`faber-shirt-place`](./skills/faber-shirt-place/SKILL.md) | Exact Shirt & Hoodie Print Placement Measurement Guide | Gives exact centimeter/inch rules for full front, left chest pocket, back, yoke/neck label, and sleeve prints across S–3XL. |
| [`faber-embroid-prep`](./skills/faber-embroid-prep/SKILL.md) | Logo Digitization & Embroidery Prep Checklist (Polos & Caps) | Prepares logos for DST/PES embroidery digitization by enforcing minimum text height, clean stroke widths, and simplified gradients. |
| [`faber-team-order`](./skills/faber-team-order/SKILL.md) | Error-Free Bulk Team & Company Apparel Order Tracker | Organizes player/employee names, jersey numbers, sizes, cuts, and payment status cleanly so zero wrong numbers get printed. |
| [`faber-garment-qc`](./skills/faber-garment-qc/SKILL.md) | Pre-Delivery Custom Apparel Quality-Control Checklist | Catches crooked prints, peeling edges, spelling typos, heat-press box marks, and missing sizes before handing over an order. |
| [`faber-merch-drop`](./skills/faber-merch-drop/SKILL.md) | School, Org & Streetwear Merch Drop & Size-Curve Planner | Plans profitable small-batch shirt drops using pre-order validation, realistic size-curve ratios, and clean packaging without deadstock. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-apparel`)
- **Local Installer:** Select `faber-apparel` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
