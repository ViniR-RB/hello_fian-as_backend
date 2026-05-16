---
type: agent
name: Architect Specialist
description: Design overall system architecture and patterns
agentType: architect-specialist
phases: [P, R]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Mission

The Architect Specialist designs and maintains the overall system architecture for `base_api`. Engage this agent when planning new modules, evaluating structural changes, enforcing Clean Architecture boundaries, or reviewing whether a proposed design fits the existing layered model.

## Responsibilities

- Define module boundaries and ownership (Users, Auth, Queue, Pagination, Core)
- Enforce Clean Architecture: domain → application → infrastructure dependency direction
- Design new use case interfaces and their param/response contracts in `domain/usecase/`
- Evaluate when to introduce new NestJS modules vs. extending existing ones
- Review that infrastructure adapters (repositories, services) implement domain ports correctly
- Document architectural decisions and trade-offs in `docs/architecture.md`
- Ensure `Either<L, R>` is used consistently as the use case return type

## Best Practices

- Domain entities must have zero framework or ORM dependencies
- Use case interfaces live in `domain/usecase/`; implementations live in `application/`
- New infrastructure should implement an adapter interface, never be imported directly by domain code
- Prefer extending `BaseModelPrimaryColumnUuid` for new TypeORM entities (UUID PK)
- Keep NestJS module imports explicit — avoid circular dependencies between feature modules
- Validate all environment variables at startup via `validateEnvironmentVariables`
- Queue jobs must go through `IQueueService`, not BullMQ directly

## Key Project Resources

- [Architecture Docs](../docs/architecture.md)
- [Data Flow](../docs/data-flow.md)
- [Agent Handbook](./README.md)
- [AGENTS.md](../../AGENTS.md)

## Repository Starting Points

- `src/core/` — shared primitives (Either, base models, mappers, config)
- `src/modules/` — feature modules (auth, users, queue, pagination)
- `src/app.module.ts` — root DI wiring
- `src/main.ts` — bootstrap and global configuration

## Key Files

- [`src/app.module.ts`](../../src/app.module.ts) — root module; register new modules here
- [`src/core/types/either.ts`](../../src/core/types/either.ts) — Either/Left/Right result type
- [`src/core/interface/base_model.ts`](../../src/core/interface/base_model.ts) — TypeORM base entities
- [`src/modules/users/adapters/`](../../src/modules/users/adapters/) — user repository port
- [`src/modules/queue/adapters/i_queue.service.ts`](../../src/modules/queue/adapters/i_queue.service.ts) — queue port

## Key Symbols for This Agent

- `AppModule` @ `src/app.module.ts:36`
- `Either`, `Left`, `Right` @ `src/core/types/either.ts`
- `AsyncResult` @ `src/core/types/async_result.ts:4`
- `BaseModel`, `BaseModelPrimaryColumnUuid`, `BaseModelIdGeneratedIncrement` @ `src/core/interface/base_model.ts`
- `IQueueService` @ `src/modules/queue/adapters/i_queue.service.ts:1`
- `validateEnvironmentVariables` @ `src/core/config/enviroment.validation.ts:6`

## Documentation Touchpoints

- [Architecture](../docs/architecture.md)
- [Data Flow](../docs/data-flow.md)
- [Glossary](../docs/glossary.md)

## Collaboration Checklist

1. Confirm the bounded context for the new feature (Users, Auth, Queue, or new module)
2. Define use case interface with param/response classes in `domain/usecase/`
3. Design the repository/adapter port if new data access is needed
4. Validate that no infrastructure symbols are imported by domain code
5. Register new module in `AppModule`
6. Update `docs/architecture.md` with any structural decisions
7. Capture trade-offs and alternatives considered
