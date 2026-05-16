---
type: doc
name: architecture
description: System architecture, layers, patterns, and design decisions
category: architecture
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Architecture Notes

This project is a NestJS-based REST API following **Clean Architecture** principles, organized into feature modules. Each module separates domain logic from infrastructure concerns via adapters, use case interfaces, and repository abstractions. The design prioritizes testability and replaceability of infrastructure without touching domain code.

## System Architecture Overview

The application is a modular monolith running on Node.js/NestJS. Requests enter through HTTP controllers, traverse application-layer use cases, and hit infrastructure repositories backed by TypeORM and PostgreSQL. Async work is dispatched through a BullMQ/Redis queue. The system bootstraps at `src/main.ts` and registers all feature modules in `AppModule`.

## Architectural Layers

- **Controllers**: HTTP entry points (`src/modules/auth/controller`, `src/app.controller.ts`) — parse requests and delegate to use cases
- **Application (Use Cases)**: Orchestration layer (`src/modules/users/application`, `src/modules/auth/application`, `src/modules/queue/application`) — implements domain use case interfaces
- **Domain**: Pure entities, use case contracts, and port interfaces (`src/modules/users/domain`, `src/modules/auth/domain`) — zero infrastructure dependencies
- **Infrastructure**: TypeORM models, repository implementations, and JWT services (`src/modules/users/infra`, `src/modules/auth/infra`) — satisfy domain ports
- **Adapters**: Interface glue between domain and infrastructure (`src/modules/users/adapters`, `src/modules/auth/adapters`, `src/modules/queue/adapters`)
- **Core**: Shared primitives — `Either` type, base models, mappers, constants, config validation (`src/core/`)
- **Pagination**: Reusable pagination DTO (`src/modules/pagination/`)

## Detected Design Patterns

| Pattern | Confidence | Locations | Description |
|---------|------------|-----------|-------------|
| Repository | 95% | `src/modules/users/adapters`, `src/modules/users/infra/repositories` | Abstracts data access behind interfaces |
| Use Case / Interactor | 95% | `src/modules/users/domain/usecase`, `src/modules/auth/domain/usecase` | Each operation is a typed interface with param/response classes |
| Either (Result type) | 90% | `src/core/types/either.ts` | Functional error handling via `Left`/`Right` instead of exceptions |
| Adapter / Port | 85% | `src/modules/queue/adapters/i_queue.service.ts` | Decouples domain from BullMQ implementation |
| Mapper | 80% | `src/core/mappers` | Converts between domain entities and persistence models |
| Module (NestJS DI) | 100% | `src/app.module.ts`, each feature module | IoC container wiring per feature boundary |

## Entry Points

- [`src/main.ts`](../../../src/main.ts) — bootstraps NestJS app, configures Swagger and global pipes
- [`src/app.module.ts`](../../../src/app.module.ts) — root module, registers all feature modules
- [`src/app.controller.ts`](../../../src/app.controller.ts) — health-check / root controller

## Public API

| Symbol | Type | Location |
|--------|------|----------|
| `AppModule` | Class | `src/app.module.ts:36` |
| `AppController` | Class | `src/app.controller.ts:5` |
| `AppService` | Class | `src/app.service.ts:4` |
| `Either` | Type | `src/core/types/either.ts:1` |
| `Left` | Class | `src/core/types/either.ts:3` |
| `Right` | Class | `src/core/types/either.ts:59` |
| `BaseModel` | Class | `src/core/interface/base_model.ts:8` |
| `BaseModelPrimaryColumnUuid` | Class | `src/core/interface/base_model.ts:16` |
| `BaseModelIdGeneratedIncrement` | Class | `src/core/interface/base_model.ts:21` |
| `IQueueService` | Interface | `src/modules/queue/adapters/i_queue.service.ts:1` |
| `CreateUserParam` / `CreateUserResponse` | Classes | `src/modules/users/domain/usecase/i_create_user_use_case.ts` |
| `LoginParam` / `LoginResponse` | Classes | `src/modules/auth/domain/usecase/i_login_use_case.ts` |
| `RefreshTokenParam` / `RefreshTokenResponse` | Classes | `src/modules/auth/domain/usecase/i_refresh_token_use_case.ts` |
| `ExtractUserParam` / `ExtractUserResponse` | Classes | `src/modules/auth/domain/usecase/i_extract_user_use_case.ts` |
| `PageOptionsDto` | Class | `src/modules/pagination/dto/page_options.dto.ts:5` |
| `validateEnvironmentVariables` | Function | `src/core/config/enviroment.validation.ts:6` |

## Internal System Boundaries

The codebase defines three main bounded contexts: **Users**, **Auth**, and **Queue**. Auth depends on Users (to look up credentials) but communicates only through domain interfaces. Queue is a cross-cutting concern exposed via `IQueueService`, keeping the BullMQ dependency isolated to the queue module's infrastructure.

## External Service Dependencies

- **PostgreSQL** — primary data store via TypeORM; credentials managed through environment variables
- **Redis** — backing store for BullMQ job queues; connection configured in `src/core/config`
- **BullMQ** — async job processing; abstracted behind `IQueueService`

## Key Decisions & Trade-offs

- **Either type over exceptions** for use case results: makes error paths explicit at compile time and forces callers to handle failures.
- **Interface-first use cases**: domain use case interfaces live in `domain/usecase`; implementations in `application/`. This keeps the domain layer framework-agnostic.
- **NestJS modules as bounded contexts**: each feature is a self-contained NestJS module, making dependency boundaries visible in the DI configuration.

## Top Directories Snapshot

- `src/core/` — ~10 files: shared types, base models, mappers, config, constants
- `src/modules/auth/` — ~15 files: auth controllers, use cases, JWT service, domain entities
- `src/modules/users/` — ~15 files: user CRUD, TypeORM model/repository, domain entities
- `src/modules/queue/` — ~5 files: BullMQ adapter, queue service application layer
- `src/modules/pagination/` — ~3 files: pagination DTO and domain entity

## Related Resources

- [Project Overview](project-overview.md)
- [Data Flow & Integrations](data-flow.md)
