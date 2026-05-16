---
type: doc
name: testing-strategy
description: Test frameworks, patterns, coverage requirements, and quality gates
category: testing
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Testing Strategy

Quality is maintained through a combination of unit tests on domain entities and use cases, and integration tests on the NestJS application layer. The `Either` pattern makes use case error paths explicit and easy to assert without try/catch.

## Test Types

- **Unit**: Jest — files named `*.spec.ts` colocated with source files
  - Existing: `src/app.controller.spec.ts`, `src/modules/users/domain/entities/user.entity.spec.ts`
  - Focus: domain entities, use case logic, pure functions in `src/core/`
  - Mocking: NestJS `Test.createTestingModule` with mocked repository/service providers
- **Integration**: NestJS testing utilities with real module wiring; database interactions can be tested with an in-memory or test-schema PostgreSQL instance
- **E2E**: Not yet configured; recommended to add `test/` directory with Supertest against a running app instance

## Running Tests

- All tests: `npm run test`
- Watch mode: `npm run test:watch`
- Coverage report: `npm run test:cov`
- E2E tests: `npm run test:e2e`

## Quality Gates

- All `*.spec.ts` files must pass before merging
- No use case should throw unhandled exceptions — failures must be returned as `Left<DomainError>`
- New domain entities should have unit tests covering entity construction and invariant validation
- Linting must pass: `npm run lint`
- TypeScript compilation must succeed: `npx tsc --noEmit`

## Troubleshooting

- If tests fail due to missing env vars, ensure a `.env.test` file exists or set `NODE_ENV=test` with required vars
- TypeORM connection errors in integration tests usually mean the test PostgreSQL instance is not running — use `docker compose up -d` before running integration tests
- BullMQ/Redis tests require a running Redis instance; mock `IQueueService` in unit tests to avoid this dependency

## Related Resources

- [Development Workflow](development-workflow.md)
