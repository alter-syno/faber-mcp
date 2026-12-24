---
name: faber-plan
description: Creates a specific, true-to-life Pyramid Prompt Plan and implementation_plan.md before coding, verifying docs/versions via web search, asking the user for missing details, and optimizing for free-tier plans. Use when the user types /faber-plan before implementing a feature or project.
---

<img src="./logo.svg" alt="faber-plan logo" width="36" height="36" />

# Faber Plan

Plan **before** building. Never guess requirements, APIs, package versions, or hosting limits. Build a **Pyramid Prompt Plan** and save a concrete, true-to-life `implementation_plan.md` optimized for **free-tier** usage.

## 1. Ask for Missing Information First (No Guessing)
Before writing the plan, inspect the workspace (if one exists) and ask the user for any unclear or missing details in one concise message:
- Target users, core goal, and must-have vs. nice-to-have scope
- Preferred stack / constraints (or confirm free-tier defaults)
- Any existing accounts, domains, or services they already use

## 2. Verify with Web Search & Official Docs
- Search the web / official documentation for **current stable versions**, **real API signatures**, and **current free-tier limits** of every service or framework in the plan.
- Never invent package names, CLI flags, or free-tier quotas from memory.

## 3. Optimize for Free-Plan Users
Design the architecture so solo builders and small teams can run in production at **\$0/month**:
- **Frontend / Edge**: Vercel Hobby, Cloudflare Pages/Workers Free, or GitHub Pages
- **Backend / Containers**: Render Free, Railway Trial/Free, Fly.io, or Cloudflare Workers
- **Database & Cache**: Supabase Free, MongoDB Atlas M0, Neon Free, SQLite, Upstash Redis Free
- **Media & Email**: Cloudinary Free, Brevo Free, Resend Free
- Explicitly note **free-tier limits** (e.g., cold starts, row/storage caps, daily email quotas, bandwidth) and how the design stays within them (caching, pagination, image optimization, debouncing).

## 4. Build the Pyramid Prompt Plan (`implementation_plan.md`)
Structure `implementation_plan.md` from top to bottom (see `references/PyramidTemplate.md`):
1. **Apex — Goal & Constraints**: 2–3 sentences defining the real-world outcome and free-tier budget.
2. **Layer 1 — Architecture & Free-Tier Stack**: Exact verified packages, versions, services, and data flow.
3. **Layer 2 — Modules, Data & APIs**: Exact files, schemas, endpoints, auth/security rules, and UI states.
4. **Layer 3 — Phased Execution & Prompts**: Small, sequential build phases with exact verification commands and acceptance checks.

## 5. Review & Revisions Loop
Present `implementation_plan.md` to the user and **wait for their feedback**:
- Let the user edit `implementation_plan.md` or ask for revisions.
- Update the plan until the user explicitly approves it—never start implementing without approval.
