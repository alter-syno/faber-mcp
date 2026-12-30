---
name: faber-marketing
description: Entry point and router for Faber Marketing (10 specialist skills) — Growth & marketing ops: ICP mapping, landing-page copy, ad creative angles, lifecycle email sequences, launch plans, conversion copy audits, lead magnets, retargeting, affiliate kits, and brand positioning.
---

# Faber Marketing Router (`faber-marketing`)

> **Category:** Product & Growth · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Zero hype clichés or fake urgency, specific customer-language copy, measurable CAC/ROAS/conversion math, verify platform ad policies (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Growth & marketing ops: ICP mapping, landing-page copy, ad creative angles, lifecycle email sequences, launch plans, conversion copy audits, lead magnets, retargeting, affiliate kits, and brand positioning.

- **Built for:** founders, indie makers, and marketers crafting sharp positioning, honest landing copy, email flows, ads, and launch plans.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-icp-map` | Ideal Customer Profile (ICP) & Pain-Point Research Map | Defines 1–2 razor-sharp buyer segments with real triggers, objections, watering holes, and exact buying language (no generic demographics). |
| `faber-landing-copy` | High-Converting, Zero-Fluff Landing Page Copywriter | Writes crisp hero headlines, value props, proof blocks, objection FAQs, and clear CTAs tailored to one audience and one goal. |
| `faber-ad-angle` | Paid Ad Creative Angles & Hook Matrix (Meta / Google / TikTok) | Generates 5 distinct test angles (pain, demo, comparison, proof, objection) with compliant copy and clear test hypotheses. |
| `faber-email-seq` | Lifecycle Email Sequence Builder (Welcome, Nurture, Win-Back) | Writes concise, human 4–6 email sequences that deliver real value, handle objections, and drive action without spammy fake urgency. |
| `faber-launch-plan` | 30-Day Product & Feature Launch Playbook | Sequences pre-launch waitlist, beta proof, launch-day channels (Product Hunt/HN/socials/email), and post-launch follow-up realistically. |
| `faber-copy-audit` | Landing-Page Conversion Copy & Objection Teardown | Audits existing landing-page copy line-by-line for clarity, specificity, trust gaps, and friction with side-by-side rewrites. |
| `faber-lead-magnet` | High-Utility Lead Magnet & Opt-In Blueprint | Designs a genuinely useful 5-minute asset (calculator, checklist, template, teardown) that attracts real buyers instead of freebie hunters. |
| `faber-retarget-plan` | Non-Creepy Retargeting & Funnel Recovery Strategy | Maps warm-audience segments (pricing-page viewers, cart abandoners, free users) to helpful reminder/proof touches with strict frequency caps. |
| `faber-affiliate-kit` | Partner, Referral & Affiliate Program Launch Kit | Structures fair commission math, cookie windows, partner swipe assets, and clear anti-spam terms for creators and customers. |
| `faber-brand-pos` | Clear Brand Positioning & Messaging House | Sharpens category, differentiation, target customer, and 3 proof pillars into a 1-page messaging house every channel stays aligned to. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-marketing` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Marketing task do you need?
1. `faber-icp-map` — Ideal Customer Profile (ICP) & Pain-Point Research Map
2. `faber-landing-copy` — High-Converting, Zero-Fluff Landing Page Copywriter
3. `faber-ad-angle` — Paid Ad Creative Angles & Hook Matrix (Meta / Google / TikTok)
4. `faber-email-seq` — Lifecycle Email Sequence Builder (Welcome, Nurture, Win-Back)
5. `faber-launch-plan` — 30-Day Product & Feature Launch Playbook
6. `faber-copy-audit` — Landing-Page Conversion Copy & Objection Teardown
7. `faber-lead-magnet` — High-Utility Lead Magnet & Opt-In Blueprint
8. `faber-retarget-plan` — Non-Creepy Retargeting & Funnel Recovery Strategy
9. `faber-affiliate-kit` — Partner, Referral & Affiliate Program Launch Kit
10. `faber-brand-pos` — Clear Brand Positioning & Messaging House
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
- `/faber-marketing` — *"Help me choose the right Faber Marketing skill. Ask me quick interactive questions first."*
- `/faber-icp-map` — *"Run ideal customer profile (icp) & pain-point research map with real verified baselines."*
- `/faber-brand-pos` — *"Walk me through clear brand positioning & messaging house step by step."*
