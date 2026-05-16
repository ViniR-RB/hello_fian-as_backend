---
type: skill
name: Bug Investigation
description: Investigate bugs systematically and perform root cause analysis. Use when Investigating reported bugs, Diagnosing unexpected behavior, or Finding the root cause of issues
skillSlug: bug-investigation
phases: [E, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

`base_api` uses the `Either<L, R>` pattern for all use case results. Most bugs surface as: (1) a `Left` result not being handled in the controller, (2) a repository throwing `UserRepositoryException`/`UserRepositoryNotFoundException` unexpectedly, (3) a missing or invalid environment variable causing startup failure, or (4) a JWT verification failure in `AuthInfraJwtService`.

## Workflow

1. Reproduce the bug consistently — via failing test or curl command
2. Identify the layer: controller, use case (application), repository (infra), or config
3. Trace the `Either` flow — find where a `Left` result is silently ignored
4. Check `UserRepositoryException` throw sites if database errors occur
5. Verify env vars are present using `validateEnvironmentVariables` schema
6. Form a hypothesis, verify with debugging or test assertions
7. Write a regression test before fixing
8. Fix the root cause — no catch-all suppression

## Examples

**Tracing a Left result:**
```typescript
// Bug: endpoint returns 200 with no body instead of 400
// Investigation: controller not checking isLeft()
const result = await this.createUserUseCase.execute(params);
// Missing: if (result.isLeft()) throw new BadRequestException(...)
return result.value; // returns undefined when Left
```

**Repository exception trace:**
```
Error: UserRepositoryNotFoundException
  at UserRepository.findById (src/modules/users/infra/repositories/...)
  // Root cause: UUID format invalid — TypeORM query returned undefined,
  // repository threw instead of returning Left
```

## Quality Bar

- Always reproduce before investigating
- Check the `Either` Left/Right flow before assuming infrastructure bugs
- Use `Test.createTestingModule` to isolate the failing layer in a test
- Write a regression `*.spec.ts` test before committing the fix
- Run `npm test` after fixing — confirm no new failures
