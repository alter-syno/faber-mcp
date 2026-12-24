# Backend: Laravel (PHP), API only

## Versions
Use the current supported stable PHP and Laravel. Check the docs first. Create the project with the official command, never by hand.

## Layers
`routes/api.php -> Controllers -> FormRequests -> Services -> Repositories -> Models`
- Thin controllers. A FormRequest for every endpoint that takes input, with `authorize()`.
- Policies for resource ownership. Use `validated()`, never `$request->all()` for writes.

## Data
- MongoDB with the official `mongodb/laravel-mongodb` package (needs the `mongodb` PHP extension in the Docker image).
- Versioned migrations create indexes and validators.
- Profiles belong to Supabase Postgres, managed by the frontend's Prisma. Do not duplicate them.

## Middleware
HMAC signature, Supabase JWT (JWKS), rate limit, body size limit, safe JSON errors in `bootstrap/app.php`. Stateless: no Laravel session login.

## Jobs and keep-alive (free plan)
- No paid worker service. Store jobs in the Mongo `Jobs` collection as in `DataAndDeploy.md`.
- PHP does not keep a process alive between requests. Run `php artisan schedule:work` as a second supervised process in the same container; it performs the keep-alive ping and processes a small job batch.
- Watch memory: the free instance is small.

## Deploy
Multi-stage Docker with a production web server (not `artisan serve`), non-root, listen on `PORT`, `APP_DEBUG=false`, cache config and routes at container start.

## Extra env names
`APP_KEY`, `APP_ENV`, `APP_DEBUG` (besides those in `Rules.md`)

## Verify
`php artisan test`, `./vendor/bin/pint --test`, `./vendor/bin/phpstan analyse` (Larastan), `composer audit`

## Names
Keep Laravel's required folders and files (`app/`, `bootstrap/`, `config/`, `routes/`, `database/`, `tests/`, `artisan`). PascalCase for classes and custom folders.
