# Backend: Spring Boot
- Current Java LTS and Spring Boot. Layering: `Controllers -> Services -> Repositories -> Models`.
- Spring Data MongoDB or the official driver, pool size from env. Jakarta Validation plus custom validators. Constructor injection only.
- Spring Security filters for signature and JWT, stateless sessions, one `@RestControllerAdvice`. Do not expose Actuator details.
- JUnit and Testcontainers where Docker is available. Spotless formatting.
- Set `-XX:MaxRAMPercentage=70` for the small free instance and keep startup light.
- Names: PascalCase package folders as requested (unusual for Java, so keep package declarations matching exactly). Keep `src/main/java`, `src/main/resources`, `pom.xml` or Gradle files, `application.yml`.
