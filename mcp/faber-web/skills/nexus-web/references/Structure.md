# Folder structure and naming

```
Client/
  Prisma/                 Schema.prisma, migrations/ (set the path in the Prisma config)
  Src/
    app/                  Next.js routes only; thin files that render a feature
    Components/
      Ui/                 shadcn base components
      Shared/             ConfirmDialog, FormField, PasswordField, Skeletons, EmptyState
    Features/<Name>/      Components/, Hooks/, Validators/, Services/, Types/
    Lib/                  ApiClient, ApiRoutes, Env, Supabase, RateLimit, Signing
    Messages/             all user-facing text
  Tests/                  Unit/, E2E/
Server/
  Src/                    Config/, Routes/, Controllers/, Services/, Repositories/,
                          Models/, Validators/, Middlewares/, Security/, Jobs/, Migrations/
  Tests/
  Dockerfile
.agents/skills/
```

## Naming: PascalCase
Use PascalCase for every file and folder we control, for example `Features/UserProfile/Components/ProfileForm.tsx`.

Keep the required name where a tool or framework demands it, or the app will break:
- Next.js: `app/`, `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`, `not-found.tsx`, `proxy.ts` (or `middleware.ts` on older versions)
- Route segment folders: lowercase kebab-case, because the folder name becomes the URL
- `package.json`, `tsconfig.json`, `next.config.ts`, `.env*`, `Dockerfile`, `migrations/` created by Prisma, `.agents/`, `SKILL.md`
- shadcn: rename generated files to PascalCase and fix the imports
- Server language exceptions are listed in `Backend.md`

Match letter case exactly in imports; Linux builds are case-sensitive.
