<p align="center">
  <img src="./public/logo.svg" alt="Faber MCP logo" width="56" height="56" />
</p>

<h1 align="center">Faber MCP — Web Library (<code>client/</code>)</h1>

<p align="center">
  Next.js + Bun + TypeScript web library for browsing all <strong>133 AI agent skills</strong> (<strong>121 web-accessible</strong>, <strong>12 local-only</strong>) and <strong>38 MCP &amp; suite packages</strong> created by <strong>alter-syno</strong> (MIT).
  Live at <a href="https://fabermcp.vercel.app"><strong>fabermcp.vercel.app</strong></a>.
</p>

---

## Pages & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Searchable library of all 133 skills & 38 MCP/suite packages with live GitHub `.zip` bundling, mobile (5/page) & desktop (9/page) pagination, compact responsive agents list, and animated mobile hamburger nav |
| `/connect` | Clean endpoint guide shown when `/mcp` is opened in a browser — lists bundled suites, all 14 local IDEs/CLIs, web AI apps, and Windows/macOS/Linux one-line installers |
| `/health` | Plain-English service status & anonymous benchmarking page (Live Ping, Avg Reply, Success Rate, Uptime, AI Apps Using This with logos & share bars, full-text/logo skeleton loading) |
| `/api/health` | Sanitized JSON health endpoint (hides backend origin URL; redirects browser `text/html` visits to `/health`) |
| `/sitemap.xml` & `/robots.txt` | Complete SEO sitemap (`/`, `/connect`, `/health`) and crawler rules (`/api/` disallowed) |

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://fabermcp.vercel.app
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
NEXT_PUBLIC_REPO_OWNER=alter-syno
NEXT_PUBLIC_REPO_NAME=faber-mcp
NEXT_PUBLIC_REPO_BRANCH=main
NEXT_PUBLIC_MCP_SERVER_URL=https://fabermcp.vercel.app
MCP_BACKEND_URL=
```

`MCP_BACKEND_URL` is **server-side only** (never exposed to browser JS) and powers the `/mcp`, `/mcp/:path*`, `/skills` rewrites and `/api/health`.

## Development

```bash
bun install
bun run dev
bun run test       # Vitest catalog checks
bun run build
```
