---
name: faber-think
description: Entry point and router for Faber Think (10 specialist skills) — Structured mental models & decision science: Fermi estimation, Bayesian updates, expected value, game-theory matrices, 2nd-order effects, base rates, pre-mortems, incentive mapping, Theory of Constraints, and ruin-risk analysis.
---

# Faber Think Router (`faber-think`)

> **Category:** Critical Thinking · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Fermi order-of-magnitude decomposition, Bayes' Theorem (`P(H|E)`), Expected Value (`EV = Σ p_i v_i`), Theory of Constraints, Kahneman outside-view base rates.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Structured mental models & decision science: Fermi estimation, Bayesian updates, expected value, game-theory matrices, 2nd-order effects, base rates, pre-mortems, incentive mapping, Theory of Constraints, and ruin-risk analysis.

- **Built for:** founders, engineers, students, strategists, and curious thinkers using structured mental models, Fermi estimation, Bayes, and risk math.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-fermi-est` | Back-of-the-Envelope Fermi Estimation Workshop | Breaks seemingly impossible numerical questions into transparent, order-of-magnitude assumptions with clean low/mid/high bounds. |
| `faber-bayes-update` | Plain-English Bayesian Probability Updater | Updates your belief cleanly using Prior × Likelihood Ratio when new evidence arrives, preventing base-rate neglect. |
| `faber-expected-val` | Expected Value & Asymmetric Bet Calculator | Evaluates uncertain choices using probability-weighted payoffs while explicitly screening out ruin risk. |
| `faber-game-matrix` | Incentive & Game-Theory Matrix Analyzer | Maps multi-player strategic situations (pricing wars, negotiations, team rules, auctions) into payoff matrices and equilibrium outcomes. |
| `faber-second-order` | 2nd- & 3rd-Order Consequence Mapper | Traces immediate effects AND downstream ripple effects (adaptations, workarounds, feedback loops) before launching a rule, policy, or change. |
| `faber-base-rate` | Outside-View Base-Rate Reality Checker | Anchors ambitious plans (timelines, launch revenue, pass rates, budgets) against real historical reference classes to beat planning fallacy. |
| `faber-premortem` | Pre-Mortem Failure-Prevention Drill | Assumes your project/launch already failed 6 months from now, lists the most probable causes, and designs concrete safeguards today. |
| `faber-incentive-map` | Follow-the-Incentives System Auditor | Maps who gets paid, promoted, or penalized in any org, marketplace, or commission structure to predict real behavior accurately. |
| `faber-bottleneck-toc` | Theory of Constraints (TOC) Single-Bottleneck Finder | Locates the ONE real constraint throttling throughput in a workflow, codebase, team, or business so effort isn't wasted on non-bottlenecks. |
| `faber-risk-matrix` | Survivable-Variance vs Catastrophic-Ruin Risk Matrix | Separates harmless everyday volatility from existential single-points-of-failure and builds a lean mitigation table. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-think` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Think task do you need?
1. `faber-fermi-est` — Back-of-the-Envelope Fermi Estimation Workshop
2. `faber-bayes-update` — Plain-English Bayesian Probability Updater
3. `faber-expected-val` — Expected Value & Asymmetric Bet Calculator
4. `faber-game-matrix` — Incentive & Game-Theory Matrix Analyzer
5. `faber-second-order` — 2nd- & 3rd-Order Consequence Mapper
6. `faber-base-rate` — Outside-View Base-Rate Reality Checker
7. `faber-premortem` — Pre-Mortem Failure-Prevention Drill
8. `faber-incentive-map` — Follow-the-Incentives System Auditor
9. `faber-bottleneck-toc` — Theory of Constraints (TOC) Single-Bottleneck Finder
10. `faber-risk-matrix` — Survivable-Variance vs Catastrophic-Ruin Risk Matrix
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-think` — *"Help me choose the right Faber Think skill. Ask me quick interactive questions first."*
- `/faber-fermi-est` — *"Run back-of-the-envelope fermi estimation workshop with real verified baselines."*
- `/faber-risk-matrix` — *"Walk me through survivable-variance vs catastrophic-ruin risk matrix step by step."*
