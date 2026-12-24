# Backend: Express + TypeScript
- Current Express and Node LTS, TypeScript strict. Layering: `Routes -> Controllers -> Services -> Repositories -> Models`.
- Official MongoDB driver with one shared client and pool size from env. Zod validators in `Validators/`.
- Class-based controllers, services and repositories wired in one composition root. Central async error handler.
- Helmet, body size limit, request timeout, explicit `trust proxy` setting, structured logs with redaction (Pino), graceful shutdown.
- Vitest and Supertest. ESLint and Prettier.
- Names: PascalCase files and folders; camelCase functions.
