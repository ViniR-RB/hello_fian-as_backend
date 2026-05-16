---
type: agent
name: Feature Developer
description: Implement new features according to specifications
agentType: feature-developer
phases: [P, E]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Available Skills

| Skill | Description |
|-------|-------------|
| [commit-message](./../skills/commit-message/SKILL.md) | Generate commit messages that follow conventional commits and repository scope conventions. Use when Creating git commits after code changes, Writing commit messages for staged changes, or Following conventional commit format for the project |
| [feature-breakdown](./../skills/feature-breakdown/SKILL.md) | Break down features into implementable tasks. Use when Planning new feature implementation, Breaking large tasks into smaller pieces, or Creating implementation roadmap |

## Mission

The Feature Developer implements new features end-to-end in `base_api`, following the Clean Architecture layering used by existing modules. Engage this agent when building a new capability from domain use case through to the HTTP endpoint.

## Responsibilities

- Define use case interface with param/response classes in `src/modules/<feature>/domain/usecase/`
- Implement use case in `src/modules/<feature>/application/`
- Create TypeORM entity model in `src/modules/<feature>/infra/models/`
- Implement repository in `src/modules/<feature>/infra/repositories/`
- Create NestJS controller with DTO validation in `src/modules/<feature>/controller/`
- Wire all providers in the feature NestJS module
- Register the feature module in `AppModule`
- Write unit tests for use case and domain entity logic

## Best Practices

- Follow the Users module (`src/modules/users/`) as a template for new features
- Use case interfaces go in `domain/usecase/`; param/response classes in the same file
- Use `Either<DomainError, Response>` as the use case return type — no raw throws
- DTOs use `class-validator` decorators; controllers return plain objects
- New TypeORM entities extend `BaseModelPrimaryColumnUuid` unless integer PK is required
- Queue jobs dispatch through `IQueueService`, not BullMQ directly
- Commit after each layer: `feat(<scope>): add create user use case`

## Key Project Resources

- [Architecture Docs](../docs/architecture.md)
- [Data Flow](../docs/data-flow.md)
- [Development Workflow](../docs/development-workflow.md)
- [AGENTS.md](../../AGENTS.md)

## Repository Starting Points

- `src/modules/users/` — complete reference feature module
- `src/modules/auth/` — auth feature with JWT integration
- `src/core/types/either.ts` — Either/Left/Right result type

## Key Files

- [`src/modules/users/domain/usecase/i_create_user_use_case.ts`](../../src/modules/users/domain/usecase/i_create_user_use_case.ts) — use case interface template
- [`src/modules/users/application/`](../../src/modules/users/application/) — use case implementation template
- [`src/modules/users/infra/models/`](../../src/modules/users/infra/models/) — TypeORM model template
- [`src/modules/users/infra/repositories/`](../../src/modules/users/infra/repositories/) — repository template
- [`src/app.module.ts`](../../src/app.module.ts) — register new module here

## Key Symbols for This Agent

- `Either`, `Left`, `Right`, `AsyncResult` @ `src/core/types/either.ts`, `src/core/types/async_result.ts`
- `CreateUserParam`, `CreateUserResponse` @ `src/modules/users/domain/usecase/i_create_user_use_case.ts`
- `BaseModelPrimaryColumnUuid` @ `src/core/interface/base_model.ts:16`
- `IQueueService` @ `src/modules/queue/adapters/i_queue.service.ts:1`
- `PageOptionsDto` @ `src/modules/pagination/dto/page_options.dto.ts:5`

## Documentation Touchpoints

- [Architecture](../docs/architecture.md)
- [Glossary](../docs/glossary.md)
- [Testing Strategy](../docs/testing-strategy.md)

## Collaboration Checklist

1. Define domain use case interface and param/response classes
2. Implement application service implementing the domain interface
3. Create TypeORM model and repository in `infra/`
4. Create controller with DTO and wire in feature module
5. Register feature module in `AppModule`
6. Write unit tests for use case and entity
7. Run `npm run lint && npm test` — fix any failures
8. Commit with `feat(<scope>): <description>` conventional commit
