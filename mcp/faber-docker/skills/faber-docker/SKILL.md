---
name: faber-docker
description: Inspect Docker daemon, running containers, images, capped container logs, and compose files via the faber-docker MCP server, with confirm-first restart and prune actions.
---

# Faber Docker — Agent Skill Guide

Use `faber-docker` MCP tools for clean, capped Docker inspection without flooding context with giant `docker logs` output.

## Tools
- `docker_detect` — verify Docker daemon availability and locate compose files (`compose.yml`, `docker-compose.yml`).
- `docker_ps` — list running (or `all: true`) containers cleanly.
- `docker_images` — list local images with tags and sizes.
- `docker_logs` — tail the last N lines (default 50, max 300) of a container.
- `docker_restart` (**risky — `confirm: true`**) — restart a container.
- `docker_prune` (**risky — `confirm: true`**) — remove dangling Docker images.

## Recommended Workflow
1. Start with `docker_detect` to confirm Docker is running and find compose files.
2. Use `docker_ps` to get exact container names before reading `docker_logs`.
3. Summarize repeated errors from logs instead of pasting raw walls of text.
4. **Confirm with the user** before calling `docker_restart` or `docker_prune` with `confirm: true`.
