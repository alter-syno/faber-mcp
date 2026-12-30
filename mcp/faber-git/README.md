<p align="center">
  <img src="./icons/logo.svg" alt="Faber Git logo" width="64" height="64" />
</p>

<h1 align="center">Faber Git (<code>faber-git</code>)</h1>

<p align="center">
  <strong>Local-PC MCP Server &amp; Skill</strong> — Local Git & Worktree MCP server: branch/status/diff summaries, stash inspection, conflict triage, hunk staging workflows, and safe commit/PR prep.
</p>

## Live Local MCP Tools
- `git_status_summary`
- `git_diff_stat`
- `git_branch_list`
- `list_skills`, `search_skills`, `get_skill`

## Local Setup
Install via the centralized Faber MCP installer:
```powershell
irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex
```
Or run directly over stdio after building `server/`:
```bash
node mcp/faber-git/dist/index.js
```

> **Scope:** Local-PC only (excluded from `https://fabermcp.vercel.app/mcp`). Part of [Faber MCP](https://github.com/alter-syno/faber-mcp) by `alter-syno` (MIT).
