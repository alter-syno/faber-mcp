---
name: masterize-command
description: Forces the use of official, up-to-date CLI commands instead of hand-writing files. Use when the user types /masterize-command, and BEFORE creating a project, app, module, component, config or migration, or installing any package.
---

<img src="./logo.svg" alt="masterize-command logo" width="36" height="36" />

# Masterize Command

**If an official command can create it, run the command. Never type it by hand.**

## Before every create or install
1. **Find** the official command for the tool.
2. **Check it is current:** read the official docs (search the web) and run `--help`. Check the latest version (`npm view <pkg> version`, `pip index versions <pkg>`, `cargo search <crate>`, or the official release page). Do not rely on memory.
3. **Check the machine:** OS, shell, installed runtime versions, current folder, package manager (follow the existing lockfile).
4. **Show** the exact command and what it will create, then run it. Use non-interactive flags that match the user's stack.
5. **Verify:** check the exit code and created files, then build or run it.

## Common starting points (verify before use)
| Need | Command |
|---|---|
| Next.js app | `bunx create-next-app@latest` |
| Vite app | `bun create vite` |
| shadcn setup and components | `bunx shadcn@latest init`, `bunx shadcn@latest add <name>` |
| Packages | `bun add <pkg>`, `bun add -d <pkg>` |
| Prisma | `bunx prisma init`, `bunx prisma migrate dev --name <name>` |
| Supabase | `bunx supabase init`, `bunx supabase migration new <name>` |
| Playwright | `bun create playwright` |
| Express | `npm init -y`, then install packages |
| Django | `django-admin startproject <name>`, `python manage.py startapp <name>` |
| ASP.NET Core | `dotnet new list`, `dotnet new webapi -n <name>`, `dotnet add package <pkg>` |
| Spring Boot | Spring Initializr (start.spring.io) or Spring CLI |
| Rust | `cargo new <name>`, `cargo add <crate>` |
| Git and GitHub | `git init`, `gh repo create` |

## Rules
- Never hand-write what a tool generates: project scaffolds, lockfiles, dependency versions, generated components, migrations, wrappers.
- Edit generated files only for what the feature needs.
- If a command fails, read the error, check the docs and fix the cause. Do NOT silently fall back to creating files by hand. If there is no working command, say why and ask first.
- Ask before commands that delete, overwrite, reset, force push, deploy, install globally or need admin rights.
- Never run a script piped from the internet without showing it and getting approval.
- Do not scaffold over an existing project.
- Never put secrets directly in a command.
- Manual writing is correct for business logic and for files no command creates.

## Report
List each command run, the version used, the result, and anything written by hand with the reason.
