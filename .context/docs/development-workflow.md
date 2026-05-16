---
type: doc
name: development-workflow
description: Day-to-day engineering processes, branching, and contribution guidelines
category: workflow
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Development Workflow

Day-to-day development follows a feature-branch flow: create a branch off `main`, implement and test locally, open a PR for review, and merge on approval. The project uses conventional commits (`feat:`, `fix:`, `refactor:`, etc.) as seen in the git log.

## Branching & Releases

- **Main branch**: `main` — always deployable
- **Feature branches**: `feat/<description>` or `fix/<description>` branched from `main`
- **Commits**: follow Conventional Commits format (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`)
- **Releases**: no explicit tagging convention observed yet; merges to `main` are the release unit

## Local Development

- Install dependencies: `npm install`
- Start in watch mode: `npm run start:dev`
- Build for production: `npm run build`
- Start production build: `npm run start:prod`
- Lint: `npm run lint`
- Format: `npm run format`
- Start infrastructure (PostgreSQL + Redis): `docker compose up -d`

Environment variables are validated at startup via `validateEnvironmentVariables` (`src/core/config/enviroment.validation.ts`). Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `REDIS_HOST`, `REDIS_PORT`, `JWT_SECRET`, and related vars before running.

## Code Review Expectations

PRs should:
- Follow Clean Architecture boundaries — no infrastructure imports in domain/use-case layers
- Use `Either` for use case return types; avoid throwing from use cases
- Include or update unit tests for use case logic
- Pass lint and type-check (`npm run lint && npx tsc --noEmit`) before requesting review
- Use conventional commit messages

See `AGENTS.md` in the repo root for guidance on AI agent collaboration in this codebase.

## Onboarding Tasks

1. Run `docker compose up -d` to start PostgreSQL and Redis
2. Copy `.env.example` to `.env` and fill in credentials
3. Run `npm install && npm run start:dev` and verify the app starts
4. Read `architecture.md` to understand the module/layer structure
5. Run `npm test` to verify the test suite passes

## Related Resources

- [Testing Strategy](testing-strategy.md)
- [Tooling](tooling.md)
