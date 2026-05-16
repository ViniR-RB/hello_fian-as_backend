---
type: doc
name: data-flow
description: How data moves through the system and external integrations
category: data-flow
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Data Flow & Integrations

Data enters the system through NestJS HTTP controllers, is validated via DTOs/pipes, passed to application-layer use cases as typed param objects, processed using domain entities, and persisted through infrastructure repositories. Results are returned as `Either<Error, Response>` values and serialized back to HTTP responses. Async side-effects are dispatched to BullMQ via `IQueueService`.

## Module Dependencies

- **AppModule** → `UsersModule`, `AuthModule`, `QueueModule`, `TypeOrmModule`, `ConfigModule`
- **AuthModule** → `UsersModule` (needs user lookup), `QueueModule` (optional async tasks)
- **UsersModule** → `CoreModule` (base models, mappers), `PaginationModule`
- **QueueModule** → Redis config from `src/core/config`
- **Core** → no internal dependencies

## Service Layer

- [`AppService`](../../../src/app.service.ts) — root health/utility service
- [`UsersApplicationService`](../../../src/modules/users/application) — orchestrates user creation and querying
- [`AuthApplicationService`](../../../src/modules/auth/application) — handles login, refresh token, and user extraction
- [`QueueApplicationService`](../../../src/modules/queue/application) — enqueues jobs via `IQueueService`
- [`AuthInfraJwtService`](../../../src/modules/auth/infra/services) — signs and verifies JWTs

## High-level Flow

```
HTTP Request
    │
    ▼
Controller (validates DTO, calls use case)
    │
    ▼
Application Use Case (domain logic, calls repository port)
    │
    ├──► Repository (TypeORM → PostgreSQL)
    │
    └──► QueueService (BullMQ → Redis) [async, optional]
    │
    ▼
Either<DomainError, ResponseObject>
    │
    ▼
HTTP Response (serialized JSON)
```

**Auth flow**: Login request → `AuthController` → `LoginUseCase` → `UserRepository` (verify credentials) → `JwtService` (sign tokens) → `LoginResponse { accessToken, refreshToken }`.

**User creation**: POST `/users` → `UsersController` → `CreateUserUseCase` → `UserRepository.save()` → `CreateUserResponse { id, email, ... }`.

## Internal Movement

Auth and Users communicate through the domain port `IUserRepository`. Auth never imports infrastructure from Users directly — it depends only on the repository interface. Queue jobs are dispatched fire-and-forget inside use cases; consumers live in the queue module's processor files.

## External Integrations

- **PostgreSQL** — all entity persistence via TypeORM; connection string from `DATABASE_URL` env var
- **Redis** — BullMQ queue backend; `REDIS_HOST` / `REDIS_PORT` env vars; connection configured in core config
- **BullMQ** — job queue; `IQueueService.add(jobName, data)` is the only integration surface used by domain code

## Observability & Failure Modes

Use case errors are wrapped in `Left<DomainError>` and mapped to HTTP error responses in the controller layer. Repository exceptions (`UserRepositoryException`, `UserRepositoryNotFoundException`) are thrown at the infrastructure boundary and caught by use cases. Queue failures are handled by BullMQ's built-in retry and dead-letter mechanisms.

## Related Resources

- [Architecture](architecture.md)
