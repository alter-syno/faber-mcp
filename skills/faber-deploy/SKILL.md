---
name: faber-deploy
description: Configure free-tier deployment using Vercel CLI (web frameworks), Netlify CLI (basic HTML/CSS/JS), and Render CLI (servers — NO Docker for JS frameworks, Dockerfile for PHP/Python/Java/C#/Rust/other). ALWAYS asks the user first before implementing Free Deployment so they can choose their own platform. Use when the user types /faber-deploy.
---

# Faber Deploy

## What this does
Gets your app ready to go online on a free host, after you choose where.

## How to ask
```
/faber-deploy prepare my app for deployment
/faber-deploy check which tools I need
/faber-deploy why did my deploy fail
```

## Words used here
| Word | Meaning |
|---|---|
| Deploy | Put the app online |
| CLI | A tool you run by typing commands |
| Dockerfile | A recipe that builds your server's environment |
| Env variables | Settings and secrets stored outside the code |

## Hard rules
1. ASK FIRST, before writing any config or running any deploy command:
   "Do you want to use Free Deployment (Vercel for frameworks / Netlify for basic HTML/CSS/JS / Render for servers), or configure your own deployment provider?"
2. Call `deploy_generate_config` with `userConfirmed: true` only after a clear yes.
3. Ask again before the actual live deploy. Permission to write config is not permission to deploy.
4. Never print or commit secrets or tokens.
5. Do not overwrite existing deploy files without showing the change.

## Routing
| Project | Platform | CLI | Docker |
|---|---|---|---|
| Next.js, Vite, React, Vue, Astro, Nuxt, SvelteKit | Vercel | `vercel` | No |
| Plain HTML, CSS, JS | Netlify | `netlify` | No |
| Express, Fastify, NestJS, Koa, Hono | Render | `render` | No |
| PHP, Laravel, Django, FastAPI, Spring Boot, ASP.NET, Rust, Go | Render | `render` | Yes |

Notes:
- If a project skill (for example `nexus-web`) or an existing Dockerfile requires Docker, that wins.
- Render needs Docker for PHP, Java and C#. It can run Python, Rust and Go without it; this table uses Docker for them by choice.
- Server-rendered framework features may not fit a static host. Check first.

## Tools
Use these when available. If not, do the work with normal commands and say so.

| Tool | Does |
|---|---|
| `deploy_detect_stack` | Identifies the project and suggests a host |
| `deploy_check_clis` | Checks `vercel`, `netlify`, `render`, `docker` |
| `deploy_generate_config` | Writes `vercel.json`, `netlify.toml`, `render.yaml`, `Dockerfile`; requires `userConfirmed: true` |

## Steps
1. Detect each service in the project.
2. Ask the question in rule 1 and wait.
3. Check the CLIs. Give official install and sign-in steps for missing ones.
4. Check current official docs for commands and free limits.
5. Show the files to be written. Write only what is needed.
6. List env variable names to set in the host's dashboard.
7. Build locally. For Docker, build the image if Docker is available.
8. Ask before deploying. After deploying, open the URL and check a health route.

## Warn the user
- Vercel Hobby is for personal, non-commercial use.
- Free Render services sleep when idle, and their disk is not permanent.
- Free limits change; check them on the host's pricing page.

## Done when
- [ ] User chose the platform
- [ ] Local build passes
- [ ] Env names listed, no values in files
- [ ] Docker image runs as non-root and uses `PORT` (if used)
- [ ] User told what is deployed and what is not

## Report format
```
Platform: <chosen>
Files written: <list>
Env names to set: <list>
Checked: <commands and results>
Live: <URL, or "not deployed">
Your next step: <one action>
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Build fails on host only | Compare runtime versions and env names; check file name letter case |
| App not reachable | Listen on `0.0.0.0` and the `PORT` variable |
| Sign in fails after deploy | Add the live URL to the auth provider's redirect list |
| CLI not signed in | Ask the user to run the CLI's login command |
