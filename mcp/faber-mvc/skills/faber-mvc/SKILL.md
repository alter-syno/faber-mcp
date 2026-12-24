---
name: faber-mvc
description: Audit, plan, and generate a clean PascalCase MVC architecture (Models, Views, Controllers, Routes, Services, Middleware, Config, Utils) and refactor existing servers only after user confirmation. Use when the user types /faber-mvc.
---

# Faber MVC — PascalCase Architecture & Refactor Skill

Use `/faber-mvc` to organize new or existing backend servers into strict, clean **PascalCase MVC** folders and files.

## Companion MCP Tools (`faber-mvc`)
- `mvc_audit` — inspects existing MVC layers and flags non-PascalCase folder/file names with suggested PascalCase renames.
- `mvc_plan_refactor` — creates a safe refactor plan showing missing layers and naming conventions **without modifying files**.
- `mvc_scaffold` (**`confirm: true`**) — creates the PascalCase MVC folders only after user approval.

## Naming & Layer Standard (PascalCase)
- `Models/` → e.g. `UserModel.ts`, `OrderModel.ts`
- `Views/` → templates/presenters/response serializers
- `Controllers/` → e.g. `UserController.ts`, `AuthController.ts`
- `Routes/` → e.g. `UserRoutes.ts`, `ApiRoutes.ts`
- `Services/` → business logic (`UserService.ts`)
- `Middleware/` → auth, validation, rate limits, error handling
- `Config/` → env, database, external service setup
- `Utils/` → shared pure helpers

## Confirmation Rule (Existing Servers)
1. Always run `mvc_audit` + `mvc_plan_refactor` first.
2. Show the proposed folder & PascalCase rename map to the user.
3. **Wait for explicit confirmation** before calling `mvc_scaffold` with `confirm: true` or moving existing files.
