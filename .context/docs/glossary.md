---
type: doc
name: glossary
description: Project terminology, type definitions, domain entities, and business rules
category: glossary
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Glossary & Domain Concepts

This document defines the core terminology, types, and domain concepts used throughout `base_api`. Understanding these terms is essential for navigating the codebase and respecting its architectural boundaries.

## Type Definitions

- [`Either<L, R>`](../../../src/core/types/either.ts:1) — discriminated union representing a result that is either a `Left` (failure) or `Right` (success); used as the return type for all use cases
- [`AsyncResult<T>`](../../../src/core/types/async_result.ts:4) — `Promise<Either<Error, T>>`; shorthand for async use case return types
- [`UserQueryOptions`](../../../src/modules/users/infra/query/query_objects.ts:3) — query filter/sort options for user repository queries
- [`UserEntityProps`](../../../src/modules/users/domain/entities/user.entity.ts:6) — shape of a User domain entity's properties
- [`AuthTokenProps`](../../../src/modules/auth/domain/entities/auth_token.entity.ts:1) — shape of an auth token domain entity (access + refresh tokens)

## Enumerations

No enums currently exported. Domain constants live in `src/core/constants/`.

## Core Terms

- **Either** — functional error-handling pattern; `Left` carries the error, `Right` carries the success value. Used instead of try/catch in use cases.
- **Use Case** — a single business operation (e.g., `CreateUser`, `Login`, `RefreshToken`). Each use case is defined as an interface in `domain/usecase/` and implemented in `application/`.
- **Domain Entity** — a pure TypeScript class representing a business object with no framework or ORM dependencies (e.g., `UserEntity`, `AuthTokenEntity`).
- **Repository** — an interface in `domain/` or `adapters/` that abstracts data access; implemented in `infra/repositories/` using TypeORM.
- **Adapter** — a port/interface that decouples the domain from infrastructure (e.g., `IQueueService`, `IUserRepository`).
- **BaseModel** — TypeORM base entity class providing common columns; three variants: `BaseModel`, `BaseModelPrimaryColumnUuid` (UUID PK), `BaseModelIdGeneratedIncrement` (auto-increment integer PK).
- **Module** — a NestJS feature module that encapsulates a bounded context (Users, Auth, Queue, Pagination).
- **Queue** — BullMQ job queue backed by Redis; accessed through `IQueueService` to keep domain code infrastructure-agnostic.
- **Pagination** — standardized cursor/offset pagination controlled by `PageOptionsDto`.
- **JWT** — JSON Web Token used for stateless authentication; issued on login and verified on protected routes.

## Acronyms & Abbreviations

- **DTO** — Data Transfer Object; input/output shapes for controller endpoints
- **ORM** — Object-Relational Mapper; TypeORM is used for PostgreSQL access
- **PK** — Primary Key
- **UUID** — Universally Unique Identifier; used as entity PKs in most models
- **JWT** — JSON Web Token; access/refresh token format
- **DI** — Dependency Injection; NestJS IoC container pattern
- **IoC** — Inversion of Control

## Personas / Actors

- **API Consumer**: Any client (frontend, mobile app, third-party) interacting with the REST API
- **Authenticated User**: A registered user with valid JWT access token
- **Admin**: Not yet modeled; future role expected when RBAC is introduced

## Domain Rules & Invariants

- A `UserEntity` must have a unique email address; violations raise `UserRepositoryException`
- Use cases must not throw; they return `Either<DomainError, Response>` — callers check `isLeft()`/`isRight()`
- Access tokens are short-lived; refresh tokens are used to obtain new access tokens via `RefreshTokenUseCase`
- Environment variables are validated at startup; the app refuses to start with missing required vars

## Related Resources

- [Project Overview](project-overview.md)
