---
type: skill
name: Feature Breakdown
description: Break down features into implementable tasks. Use when Planning new feature implementation, Breaking large tasks into smaller pieces, or Creating implementation roadmap
skillSlug: feature-breakdown
phases: [P]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

New features in `base_api` follow a standard layer sequence: domain use case interface → application service → TypeORM model + repository → NestJS controller + DTO → module wiring → `AppModule` registration → tests. Use the Users module (`src/modules/users/`) as the reference implementation.

## Workflow

1. Identify the bounded context (existing module or new one)
2. Define the domain use case interface and param/response types
3. Break into tasks following the layer sequence below
4. Identify dependencies between tasks (domain before application, infra before controller)
5. Add acceptance criteria per task
6. Flag unknowns (e.g. new TypeORM relationships, Redis usage)

## Examples

**Feature breakdown — "Add product catalog module":**
```
## Feature: Product Catalog

### Task 1: Domain use case interface
- Create `src/modules/products/domain/usecase/i_create_product_use_case.ts`
- Define `CreateProductParam`, `CreateProductResponse`
- Acceptance: Interface compiles, param/response types exported

### Task 2: TypeORM model + repository
- Create `ProductModel` extending `BaseModelPrimaryColumnUuid` in `infra/models/`
- Create `IProductRepository` adapter in `adapters/`
- Implement `ProductRepository` in `infra/repositories/`
- Acceptance: TypeORM migration creates `products` table

### Task 3: Application use case
- Implement `CreateProductService` in `application/`
- Returns `Either<ProductRepositoryException, CreateProductResponse>`
- Acceptance: Unit test covers success + failure paths

### Task 4: Controller + DTO + module wiring
- Create `ProductsController` with `@Post()` endpoint
- Add `CreateProductDto` with class-validator decorators
- Create `ProductsModule`, wire providers, register in `AppModule`
- Acceptance: `POST /products` returns 201

### Dependencies:
Task 2 requires Task 1 (for interface)
Task 3 requires Task 2 (for repository)
Task 4 requires Task 3 (for use case)
```

## Quality Bar

- Each task maps to one Clean Architecture layer
- Domain task always comes first — no infra before the interface exists
- Each task has a clear acceptance criterion
- Flag if a task needs a new NestJS module vs. extending existing
- Note Redis/BullMQ usage if async jobs are needed
