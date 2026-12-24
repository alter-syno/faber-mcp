---
name: seo-master
description: Adds complete technical and on-page SEO to a web project (metadata, Google Search Console, JSON-LD, Open Graph images, sitemap, robots.txt, alt text). Use when the user types /seo-master or asks about SEO, ranking, social previews or discoverability.
---

<img src="./logo.svg" alt="seo-master logo" width="36" height="36" />

# SEO Master

Production quality. Every title, description and image must be specific to its page. No keyword stuffing, fake reviews or ratings, hidden text or copied content. Never promise rankings.

## 1. Ask first (one message, then wait)
1. Google Search Console verification code (the `content` value of the meta tag). If not ready: explain how to get it (add property, choose HTML tag) and continue with it empty.
2. Production URL.
3. Site name, what it does, who it is for, target country and language.
4. Logo and brand colors.

Store in env: `SITE_URL`, `GOOGLE_SITE_VERIFICATION`. Write the values the user gives into the env file yourself.

## 2. Suggest a distinctive name
Offer 5 options with a tagline and why each is easy to find: short, easy to spell and say, not a common dictionary phrase. Search the web for existing uses and say what you found. Domain and trademark availability must be checked by the user. Do not rename anything without a Yes.

## 3. Audit, then implement
List every route and mark it public (index) or private (noindex). Then follow `references/Checklist.md`.

## 4. Verify
Build, then inspect the rendered HTML of each public route. Run Lighthouse if possible. Give the user the manual steps: verify in Search Console, submit the sitemap, test with Rich Results Test and a social preview debugger. Report only what you actually ran.
## Companion MCP Tools (`faber-utility`)
When the `faber-utility` MCP server is available, audit the project first with:
- `seo_audit_project` — check `robots.txt`, `sitemap.xml`, and core HTML SEO tags (`<title>`, meta description, `og:title`, canonical).
