---
type: skill
name: Refactoring
description: Refactor code safely with a step-by-step approach. Use when Improving code structure without changing behavior, Reducing code duplication, or Simplifying complex logic
skillSlug: refactoring
phases: [E]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

Common refactoring targets in `base_api`: use cases that throw instead of returning `Either`, application services that duplicate repository access logic, domain files that import from `infra/`, and TypeORM entities that don't extend a base model. Run `npm test` after each step — the test suite is the safety net.

## Workflow

1. Ensure a `*.spec.ts` test covers the target before changing it (write one if missing)
2. Identify the single improvement to make (one concern per commit)
3. Make the change — keep it minimal and behavior-preserving
4. Run `npm test` — if tests break, you changed behavior; revert and investigate
5. Commit with `refactor(<scope>): <description>`
6. Repeat for the next concern

## Examples

**Convert throw to Either:**
```typescript
// Before: throws from use case
async execute(params: CreateUserParam): Promise<CreateUserResponse> {
  const user = await this.repo.save(params); // throws UserRepositoryException
  return user;
}

// After: returns Either
async execute(params: CreateUserParam): AsyncResult<CreateUserResponse> {
  try {
    const user = await this.repo.save(params);
    return right(user);
  } catch (e) {
    return left(e instanceof UserRepositoryException ? e : new UserRepositoryException(e.message));
  }
}
```

**Extract duplicated mapper logic:**
```typescript
// Before: two application services both map UserModel → UserEntity inline
// After: extract to src/core/mappers/user.mapper.ts and call from both
```

## Quality Bar

- Never refactor without a passing test first
- One refactoring type per commit (don't mix extract + rename)
- `refactor:` commits must not change observable behavior
- If `npm test` fails after refactoring, revert — don't suppress the test
- Do not mix refactoring with new features in the same PR
