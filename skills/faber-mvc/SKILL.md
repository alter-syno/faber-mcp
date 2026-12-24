---
name: faber-mvc
description: Audit, plan, and generate a clean PascalCase MVC architecture (Models, Views, Controllers, Routes, Services, Middleware, Config, Utils) and refactor existing servers only after user confirmation. Use when the user types /faber-mvc.
---

# Faber MVC

## What this does
Organizes server code so each file has one clear job.

## How to ask
```
/faber-mvc audit my server
/faber-mvc plan a refactor of the order feature
```

## Words used here
| Word | Meaning |
|---|---|
| MVC | Model, View, Controller: separating data, output and request handling |
| Service | Where business rules live |
| Middleware | Code that runs before the controller |

## Hard rules
1. Audit and plan before changing anything.
2. Wait for explicit approval before creating folders, moving or renaming.
3. Framework requirements beat PascalCase (for example `manage.py`, `app/`, `routes/`, Java and Rust conventions).
4. Refactoring must not change behavior or URLs.

## Tools
These MCP tools belong to the `faber-mvc` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `mvc_audit` | Finds layers and naming problems |
| `mvc_plan_refactor` | Plans without modifying |
| `mvc_scaffold` | Creates folders; requires `confirm: true` |

## Steps
1. Audit and plan.
2. Show folder map, rename map and risks. Wait.
3. Create a branch or commit first.
4. Move one feature at a time and update imports.
5. Build and test after each move.

## Layers
| Folder | Holds | Example |
|---|---|---|
| `Models/` | Data shape | `UserModel.ts` |
| `Views/` | Response serializers or templates | `UserView.ts` |
| `Controllers/` | Request handling only | `UserController.ts` |
| `Routes/` | Route table | `UserRoutes.ts` |
| `Services/` | Business logic | `UserService.ts` |
| `Middleware/` | Auth, validation, rate limits, errors | |
| `Config/` | Env and service setup | |
| `Utils/` | Small pure helpers | |

Extensions follow the project language.

## Guide and examples
### Request path
`Route -> Middleware -> Controller -> Service -> Model -> View (response)`

### Example
```ts
// Controller: reads the request, calls a service, replies
async create(req, res) {
  const order = await this.orders.create(req.user.id, req.body);
  res.status(201).json(OrderView.one(order));
}
```
Price calculation belongs in `OrderService`, not here. `req.body` must already be validated by middleware.
### Signs a refactor is needed
Database queries inside routes, the same rule copied twice, or one file doing everything.

## Done when
- [ ] URLs and responses unchanged
- [ ] Imports match file name case
- [ ] Build and tests pass
- [ ] No file does two jobs

## Example report (format only, never copy the results)
```
Found: 3 routes with database code
Plan: move to OrderService, rename 2 files
Waiting for your approval
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Module not found | An import path or letter case is wrong |
| Framework ignores a file | It needs a specific name; restore it |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
