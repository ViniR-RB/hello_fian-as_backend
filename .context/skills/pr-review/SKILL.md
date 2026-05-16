---
type: skill
name: Pr Review
description: Review pull requests against team standards and best practices. Use when Reviewing a pull request before merge, Providing feedback on proposed changes, or Validating PR meets project standards
skillSlug: pr-review
phases: [R, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

PRs in `base_api` must: respect Clean Architecture boundaries, return `Either` from use cases, include tests, use conventional commits, and pass `npm run lint && npm test`. The most common issues are infrastructure leaking into domain, missing `Either` handling in controllers, and missing tests for new use cases.

## Workflow

1. Read the PR description and linked issue for context
2. Check layer boundaries: no `infra/` imports in `domain/` or `application/`
3. Verify use cases return `Either` — no unhandled throws
4. Confirm DTOs have class-validator decorators
5. Check for hardcoded secrets or credentials
6. Verify `*.spec.ts` tests cover new logic
7. Confirm conventional commit message format
8. Approve or request changes with specific file:line feedback

## Examples

**Approval:**
```
Clean implementation — domain interface, application service, and repository are correctly layered.
Either is used consistently with both Left and Right paths tested.

One suggestion: `src/modules/products/controller/create_product.controller.ts:32`
— consider mapping Left to `ConflictException` instead of generic `BadRequestException`
for duplicate product names.

Approved ✅
```

**Request changes:**
```
Two items need attention before merge:

1. `src/modules/products/domain/usecase/i_create_product_use_case.ts:5`
   — imports `ProductModel` from infra. Domain must not depend on infrastructure.
   Fix: use a plain interface or domain entity type instead.

2. No test for the failure path (Left) in `CreateProductService`.
   Add a spec that asserts `isLeft()` when the repository throws.
```

## Quality Bar

- Domain files must not import from `infra/` — flag and block
- Use cases must return `Either` — flag any that throw
- At least one test for each new use case (happy path + failure path)
- No secrets or credentials in any changed file
- Conventional commit format on all commits in the PR
- `npm run lint && npm test` must pass
