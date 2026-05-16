---
type: skill
name: Code Review
description: Review code quality, patterns, and best practices. Use when Reviewing code changes for quality, Checking adherence to coding standards, or Identifying potential bugs or issues
skillSlug: code-review
phases: [R, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

`base_api` enforces Clean Architecture. The most common review findings are: domain files importing from `infra/`, use cases throwing instead of returning `Left`, missing `class-validator` decorators on DTOs, and TypeORM entities not extending a base model. File naming follows `snake_case`; class names follow `PascalCase`.

## Workflow

1. Verify the PR description matches the code changes
2. Check layer boundary compliance: domain → application → infrastructure (one-way)
3. Verify use cases return `Either<DomainError, Response>` — no unhandled throws
4. Review DTO decorators and controller guard usage
5. Check for hardcoded secrets or credentials
6. Confirm new entities extend `BaseModelPrimaryColumnUuid` or `BaseModelIdGeneratedIncrement`
7. Verify at least one `*.spec.ts` covers new logic
8. Leave feedback with file:line references

## Examples

**Layer violation (reject):**
```typescript
// domain/usecase/i_create_user_use_case.ts — WRONG
import { UserModel } from '../../infra/models/user.model'; // infra in domain!
```

**Either misuse (reject):**
```typescript
// application/create_user.service.ts — WRONG
async execute(params): Promise<CreateUserResponse> {
  const user = await this.repo.save(params); // throws on error, no Either
  return user;
}
```

**Correct pattern (approve):**
```typescript
async execute(params): AsyncResult<CreateUserResponse> {
  try {
    const user = await this.repo.save(params);
    return right(user);
  } catch (e) {
    return left(new UserRepositoryException(e.message));
  }
}
```

## Quality Bar

- Domain files must not import from `infra/` or `application/`
- Use cases must return `Either` — flag any that throw
- DTOs must have `class-validator` decorators
- No hardcoded secrets, connection strings, or credentials
- New entities must extend a base model from `src/core/interface/base_model.ts`
- At least one test must cover the new use case or entity
