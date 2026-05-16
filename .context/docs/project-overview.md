---
type: doc
name: project-overview
description: High-level overview of the project, its purpose, and key components
category: overview
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Overview

`base_api` is a production-ready NestJS REST API boilerplate implementing Clean Architecture with JWT authentication, user management, background job queues (BullMQ/Redis), and PostgreSQL persistence. It serves as a reusable foundation for building new backend services without re-implementing auth, DI wiring, or architectural scaffolding from scratch.

> **Semantic Snapshot**: Use `context({ action: "getMap", section: "all" })` for generated stack, architecture layers, key files, and dependency hotspots.

## Quick Facts

- Root: `/home/vini/Desktop/base_api`
- Language: TypeScript (NestJS framework)
- Entry: `src/main.ts`
- Database: PostgreSQL via TypeORM
- Queue: BullMQ backed by Redis
- Auth: JWT (access + refresh tokens)

## Entry Points

- [`src/main.ts`](../../../src/main.ts) — NestJS bootstrap, Swagger setup, global validation pipes
- [`src/app.module.ts`](../../../src/app.module.ts) — root module registering all feature modules
- [`src/app.controller.ts`](../../../src/app.controller.ts) — root health-check controller

## Key Exports

- `AppModule` — root NestJS module
- `Either` / `Left` / `Right` — functional result type used across all use cases
- `BaseModel`, `BaseModelPrimaryColumnUuid`, `BaseModelIdGeneratedIncrement` — TypeORM base entities
- `IQueueService` — queue abstraction interface
- Use case param/response types: `CreateUserParam`, `LoginParam`, `RefreshTokenParam`, `ExtractUserParam`
- `PageOptionsDto` — standardized pagination input
- `validateEnvironmentVariables` — environment config validator

## File Structure & Code Organization

- `src/core/` — shared primitives: Either type, base models, mappers, config validation, constants
- `src/modules/auth/` — authentication: controller, JWT service, login/refresh/extract use cases
- `src/modules/users/` — user management: TypeORM model, repository, create/query use cases
- `src/modules/queue/` — BullMQ job queue: adapter interface, application service
- `src/modules/pagination/` — pagination DTO and domain entity
- `docker-compose.yml` — PostgreSQL + Redis local dev infrastructure
- `src/main.ts` — application bootstrap

## Technology Stack Summary

- **Runtime**: Node.js with NestJS (TypeScript)
- **Database**: PostgreSQL accessed via TypeORM with migration support
- **Queue**: BullMQ on Redis for async job processing
- **Auth**: JWT (@nestjs/jwt), bcrypt for password hashing
- **Validation**: class-validator + class-transformer via NestJS global ValidationPipe
- **Config**: `@nestjs/config` with Joi schema validation at startup
- **Testing**: Jest with NestJS testing utilities
- **Linting/Formatting**: ESLint + Prettier
- **Containerization**: Docker Compose for local dev infrastructure

## Core Framework Stack

NestJS structures the app as a DI module tree. Each feature module (Auth, Users, Queue) is a bounded context with its own controllers, services, and repository bindings. Clean Architecture layers (domain → application → infrastructure) are enforced by TypeScript module boundaries — infrastructure never leaks into domain files.

## Getting Started Checklist

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `REDIS_HOST`, `REDIS_PORT`, `JWT_SECRET`
3. Start infrastructure: `docker compose up -d`
4. Run database migrations (if applicable): `npm run typeorm:migration:run`
5. Start dev server: `npm run start:dev`
6. Verify at `http://localhost:3000` and Swagger at `http://localhost:3000/api`
7. Run tests: `npm test`

## Related Resources

- [Architecture](architecture.md)
- [Development Workflow](development-workflow.md)
- [Tooling](tooling.md)
