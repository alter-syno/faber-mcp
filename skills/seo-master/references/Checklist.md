# SEO checklist (examples assume Next.js App Router)

## Every page
- Unique `title` (about 50-60 characters) and `description` (about 140-160) through `metadata` or `generateMetadata`
- Canonical URL, `metadataBase`, `lang`, viewport
- One `h1`, ordered headings, semantic HTML, descriptive internal links
- Sign in and sign up are PUBLIC and indexed: unique title and description, canonical without query strings, Open Graph and X tags with their own 1200x630 image, one `h1`, short helpful server-rendered text, breadcrumb JSON-LD, listed in the sitemap, allowed in robots. Never put emails, tokens or return URLs in metadata or canonicals.
- Private pages (dashboard, profile, complete profile, forgot and reset password, auth callback): title plus `noindex`. Never list them in the sitemap. They still need login; noindex is not security.

## Site files
- `app/sitemap.ts` (public and dynamic pages, real `lastModified`)
- `app/robots.ts` (allow public, disallow private and API, point to the sitemap; block everything on preview deployments)
- `app/manifest.ts`, favicon, app icons
- Custom `not-found` page returning 404; 301 redirects for moved URLs
- `llms.txt` is optional; do not present it as a ranking factor

## Social
- Open Graph and X card tags on every public page
- Original 1200x630 image per page or template (`opengraph-image.tsx`), readable title, brand

## Verification
`metadata.verification.google` read from `GOOGLE_SITE_VERIFICATION`.

## Structured data (JSON-LD)
One reusable `JsonLd` component that escapes `<`. Use only types that match visible content: Organization, WebSite, BreadcrumbList, Article, Product, SoftwareApplication, FAQPage. Rich results are never guaranteed.

## Images
Meaningful `alt` (empty for decorative), `next/image` with width, height and `sizes`, Cloudinary automatic format and quality, descriptive kebab-case public ids.

## Speed and access
Server render public content, optimize fonts, lazy load below the fold, avoid layout shift (skeletons match content), keyboard and contrast checks. Aim for LCP under 2.5s, INP under 200ms, CLS under 0.1.

## Reuse
One `SeoConfig` (site name, defaults) and one `BuildMetadata()` helper. No repeated tag code. Keep PascalCase for own files; keep the framework's reserved names.

## Content
Suggest a clear About page, contact details, real headings people search for, and pages that answer real questions. No analytics or tracking unless asked.
