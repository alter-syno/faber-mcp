# Faber Think (`faber-think`)

> **Critical Thinking Suite · 11 Skills** (1 router + 10 specialists)
> Structured mental models & decision science: Fermi estimation, Bayesian updates, expected value, game-theory matrices, 2nd-order effects, base rates, pre-mortems, incentive mapping, Theory of Constraints, and ruin-risk analysis.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-think`](./skills/faber-think/SKILL.md) | Faber Think Router | Entry point that routes to the matching specialist skill |
| [`faber-fermi-est`](./skills/faber-fermi-est/SKILL.md) | Back-of-the-Envelope Fermi Estimation Workshop | Breaks seemingly impossible numerical questions into transparent, order-of-magnitude assumptions with clean low/mid/high bounds. |
| [`faber-bayes-update`](./skills/faber-bayes-update/SKILL.md) | Plain-English Bayesian Probability Updater | Updates your belief cleanly using Prior × Likelihood Ratio when new evidence arrives, preventing base-rate neglect. |
| [`faber-expected-val`](./skills/faber-expected-val/SKILL.md) | Expected Value & Asymmetric Bet Calculator | Evaluates uncertain choices using probability-weighted payoffs while explicitly screening out ruin risk. |
| [`faber-game-matrix`](./skills/faber-game-matrix/SKILL.md) | Incentive & Game-Theory Matrix Analyzer | Maps multi-player strategic situations (pricing wars, negotiations, team rules, auctions) into payoff matrices and equilibrium outcomes. |
| [`faber-second-order`](./skills/faber-second-order/SKILL.md) | 2nd- & 3rd-Order Consequence Mapper | Traces immediate effects AND downstream ripple effects (adaptations, workarounds, feedback loops) before launching a rule, policy, or change. |
| [`faber-base-rate`](./skills/faber-base-rate/SKILL.md) | Outside-View Base-Rate Reality Checker | Anchors ambitious plans (timelines, launch revenue, pass rates, budgets) against real historical reference classes to beat planning fallacy. |
| [`faber-premortem`](./skills/faber-premortem/SKILL.md) | Pre-Mortem Failure-Prevention Drill | Assumes your project/launch already failed 6 months from now, lists the most probable causes, and designs concrete safeguards today. |
| [`faber-incentive-map`](./skills/faber-incentive-map/SKILL.md) | Follow-the-Incentives System Auditor | Maps who gets paid, promoted, or penalized in any org, marketplace, or commission structure to predict real behavior accurately. |
| [`faber-bottleneck-toc`](./skills/faber-bottleneck-toc/SKILL.md) | Theory of Constraints (TOC) Single-Bottleneck Finder | Locates the ONE real constraint throttling throughput in a workflow, codebase, team, or business so effort isn't wasted on non-bottlenecks. |
| [`faber-risk-matrix`](./skills/faber-risk-matrix/SKILL.md) | Survivable-Variance vs Catastrophic-Ruin Risk Matrix | Separates harmless everyday volatility from existential single-points-of-failure and builds a lean mitigation table. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-think`)
- **Local Installer:** Select `faber-think` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
