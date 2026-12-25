---
name: faber-deploy
description: Configure free-tier deployment using Vercel CLI (web frameworks), Netlify CLI (basic HTML/CSS/JS), and Render CLI (servers — NO Docker for JS frameworks, Dockerfile for PHP/Python/Java/C#/Rust/other). ALWAYS asks the user first before implementing Free Deployment so they can choose their own platform. Use when the user types /faber-deploy.
---

# Faber Deploy — Ask-First Free Deployment Workflow

Use `/faber-deploy` when configuring deployment for frontends or backend servers.

## Critical Rule: ALWAYS Ask the User First
Many developers use their own hosting stack. **Before writing any deployment config or running any deploy CLI**, ALWAYS ask:
> *"Do you want to use Free Deployment (Vercel for frameworks / Netlify for basic HTML/CSS/JS / Render for servers), or configure your own deployment provider?"*

Only call `deploy_generate_config` with `userConfirmed: true` **after** the user says yes.

## Default Free Deployment Routing
| Project Type | Platform | CLI Required | Docker? |
| :--- | :--- | :--- | :--- |
| Frontend web framework (Next.js, Vite, React, Vue, Astro, Nuxt, SvelteKit) | **Vercel** | `vercel` CLI | No |
| Basic static web (HTML, CSS, JS) | **Netlify** | `netlify` CLI | No |
| JavaScript/TypeScript server (Express, Fastify, NestJS, Koa, Hono) | **Render** | `render` CLI | **No** |
| Non-JS framework or vanilla server (PHP, Laravel, Django, FastAPI, Spring Boot, ASP.NET, Rust, Go) | **Render** | `render` CLI | **Yes** (`Dockerfile`) |

## Companion MCP Tools (`faber-deploy`)
- `deploy_detect_stack` — classifies the project and recommends Vercel / Netlify / Render (+ whether Docker is required).
- `deploy_check_clis` — verifies whether `vercel`, `netlify`, `render`, and `docker` CLIs are installed locally.
- `deploy_generate_config` (**requires `userConfirmed: true`**) — writes `vercel.json`, `netlify.toml`, `render.yaml`, and/or `Dockerfile` only after explicit approval.
