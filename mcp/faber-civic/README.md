# Faber Civic (`faber-civic`)

> **Community Suite · 11 Skills** (1 router + 10 specialists)
> Local community & org governance: plain bylaws, Robert's Rules, factual petitions, budget audits, calm town halls, FOI/public-records requests, fair elections, co-op starters, disaster drills, and neighbor safety.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-civic`](./skills/faber-civic/SKILL.md) | Faber Civic Router | Entry point that routes to the matching specialist skill |
| [`faber-bylaws-plain`](./skills/faber-bylaws-plain/SKILL.md) | Plain-English HOA, Co-Op & Org Bylaws Translator | Turns dense association bylaws or student-org constitutions into clear tables of rights, voting thresholds, quorum rules, and gaps. |
| [`faber-roberts-rules`](./skills/faber-roberts-rules/SKILL.md) | Orderly Assembly & Robert's Rules Quick Cheat Sheet | Gives chairs and members a practical 1-page parliamentary guide for motions, seconds, amendments, points of order, and voting. |
| [`faber-petition-draft`](./skills/faber-petition-draft/SKILL.md) | Clear, Factual Community Petition & Request Letter | Writes persuasive, evidence-backed neighborhood or campus petitions with a single concrete ask and clean signature/delivery plan. |
| [`faber-public-budget`](./skills/faber-public-budget/SKILL.md) | Community, HOA & Org Budget Reader & Red-Flag Auditor | Audits association or local budgets for unexplained line items, reserve-fund gaps, missing competitive bids, and cashflow risks. |
| [`faber-townhall-plan`](./skills/faber-townhall-plan/SKILL.md) | Calm, Time-Boxed Community Town Hall Facilitator Plan | Structures a 60–90 minute neighborhood or org town hall with ground rules, timed speaker queues, Q&A parking lots, and visible decisions. |
| [`faber-foi-request`](./skills/faber-foi-request/SKILL.md) | Clean Public-Records / Freedom-of-Information Request | Drafts narrow, specific, legally respectful public-records requests with clear scope, date ranges, and digital-format preferences. |
| [`faber-election-fair`](./skills/faber-election-fair/SKILL.md) | Transparent Org, Club & HOA Election Checklist | Designs tamper-resistant nominations, voter-roll verification, secret ballots, proxy limits, and open vote tallying. |
| [`faber-coop-start`](./skills/faber-coop-start/SKILL.md) | Local Cooperative & Community Association Starter Roadmap | Outlines member alignment, feasibility math, governance roles, and official registration checkpoints (not legal advice). |
| [`faber-disaster-drill`](./skills/faber-disaster-drill/SKILL.md) | Neighborhood & Condo Floor Disaster & Evacuation Drill | Builds a simple floor/block emergency plan: assembly point, buddy pairs for seniors/PWDs, offline comms, and a 20-minute drill. |
| [`faber-neighbor-watch`](./skills/faber-neighbor-watch/SKILL.md) | Practical, Non-Vigilante Street & Building Safety Plan | Coordinates lighting audits, verified-alert group rules, package/delivery safety, and official police/barangay contact trees. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-civic`)
- **Local Installer:** Select `faber-civic` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
