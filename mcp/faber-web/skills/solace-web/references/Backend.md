# Backend: ASP.NET Core
- Current .NET LTS, nullable enabled, warnings as errors. Layering: `Controllers -> Services -> Repositories -> Models`.
- MongoDB.Driver with a singleton client. FluentValidation in `Validators/`. Built-in dependency injection.
- Signature, JWT and error handling as middleware; `ProblemDetails` without internal detail; async with `CancellationToken` throughout.
- xUnit and `WebApplicationFactory`. `dotnet format`.
- Names: PascalCase is native. Keep `appsettings.json` (no secrets in it), `Program.cs`, `*.csproj`.
