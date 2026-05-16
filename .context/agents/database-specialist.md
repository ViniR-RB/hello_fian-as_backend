---
type: agent
name: Database Specialist
description: Design and optimize database schemas
agentType: database-specialist
phases: [P, E]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Mission

The Database Specialist designs PostgreSQL schemas, writes TypeORM entities, and optimizes queries in `base_api`. Engage this agent when adding new tables, writing migrations, tuning queries, or designing entity relationships.

## Responsibilities

- Design TypeORM entity models in `src/modules/<feature>/infra/models/`
- Choose the correct base model: `BaseModelPrimaryColumnUuid` (UUID PK) or `BaseModelIdGeneratedIncrement` (integer PK)
- Write TypeORM migrations for schema changes
- Define typed query option objects in `infra/query/` (pattern: `UserQueryOptions`)
- Optimize repository queries — add indexes for frequent filter/sort columns
- Ensure repositories throw `UserRepositoryException`/`UserRepositoryNotFoundException` on failure

## Best Practices

- Default to `BaseModelPrimaryColumnUuid` for new entities unless sequential IDs are required
- Always use TypeORM migrations — never `synchronize: true` in production
- Repository methods must throw, not return null silently
- Use `QueryBuilder` for complex queries; simple CRUD can use `Repository<T>` methods
- Keep domain entities (`domain/entities/`) pure — no TypeORM decorators; decorators belong in `infra/models/`
- Add database indexes for columns used in WHERE or ORDER BY clauses

## Key Project Resources

- [Architecture Docs](../docs/architecture.md)
- [Data Flow](../docs/data-flow.md)
- [AGENTS.md](../../AGENTS.md)

## Repository Starting Points

- `src/modules/users/infra/models/` — TypeORM entity model reference
- `src/modules/users/infra/repositories/` — repository implementation reference
- `src/modules/users/infra/query/` — typed query options
- `src/core/interface/base_model.ts` — base entity classes

## Key Files

- [`src/core/interface/base_model.ts`](../../src/core/interface/base_model.ts) — `BaseModel`, `BaseModelPrimaryColumnUuid`, `BaseModelIdGeneratedIncrement`
- [`src/modules/users/infra/models/`](../../src/modules/users/infra/models/) — TypeORM user model
- [`src/modules/users/infra/repositories/`](../../src/modules/users/infra/repositories/) — user repository implementation
- [`src/modules/users/infra/query/query_objects.ts`](../../src/modules/users/infra/query/query_objects.ts) — `UserQueryOptions`
- [`src/modules/users/exceptions/user_repository.exception.ts`](../../src/modules/users/exceptions/user_repository.exception.ts) — repository exceptions

## Key Symbols for This Agent

- `BaseModel` @ `src/core/interface/base_model.ts:8`
- `BaseModelPrimaryColumnUuid` @ `src/core/interface/base_model.ts:16`
- `BaseModelIdGeneratedIncrement` @ `src/core/interface/base_model.ts:21`
- `UserQueryOptions` @ `src/modules/users/infra/query/query_objects.ts:3`
- `UserRepositoryException` @ `src/modules/users/exceptions/user_repository.exception.ts:4`
- `UserRepositoryNotFoundException` @ `src/modules/users/exceptions/user_repository.exception.ts:9`
- `UserEntityProps` @ `src/modules/users/domain/entities/user.entity.ts:6`

## Documentation Touchpoints

- [Architecture](../docs/architecture.md)
- [Data Flow](../docs/data-flow.md)
- [Glossary](../docs/glossary.md)

## Collaboration Checklist

1. Confirm whether UUID or integer PK is needed — extend the correct base model
2. Create TypeORM model in `infra/models/` with decorators
3. Create pure domain entity in `domain/entities/` without TypeORM decorators
4. Implement repository in `infra/repositories/`
5. Write TypeORM migration file for schema change
6. Define typed query options in `infra/query/` if filtering is needed
7. Run `npm run test` and verify repository tests pass
