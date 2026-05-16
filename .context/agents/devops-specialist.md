---
type: agent
name: Devops Specialist
description: Design and maintain CI/CD pipelines
agentType: devops-specialist
phases: [E, C]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Mission

The DevOps Specialist maintains the infrastructure, Docker setup, and CI/CD pipeline for `base_api`. Engage this agent when configuring Docker Compose, setting up CI pipelines, managing environment variables, or preparing production deployments.

## Responsibilities

- Maintain `docker-compose.yml` for local dev (PostgreSQL + Redis)
- Configure environment variable schema in `src/core/config/` and `validateEnvironmentVariables`
- Set up and maintain CI pipelines (lint → test → build gates)
- Manage production build: `npm run build` → `dist/` → `npm run start:prod`
- Ensure secrets are never committed — validate `.gitignore` covers `.env`
- Configure health-check endpoints (root `AppController`)
- Document infrastructure requirements and deployment steps

## Best Practices

- All required environment variables must be declared in the Joi validation schema at `src/core/config/enviroment.validation.ts`
- Use Docker Compose named volumes for PostgreSQL data persistence in local dev
- CI must run: `npm run lint`, `npm run test`, `npm run build` in order
- Never use `synchronize: true` in TypeORM config for non-development environments
- Redis and PostgreSQL connection configs should be read from `ConfigService`, never hardcoded

## Key Project Resources

- [Development Workflow](../docs/development-workflow.md)
- [Tooling](../docs/tooling.md)
- [Security Notes](../docs/security.md)
- [AGENTS.md](../../AGENTS.md)

## Repository Starting Points

- `docker-compose.yml` — PostgreSQL + Redis local services
- `src/core/config/` — environment config and validation
- `src/main.ts` — bootstrap; global pipes and Swagger setup
- `src/app.controller.ts` — health-check endpoint

## Key Files

- [`docker-compose.yml`](../../docker-compose.yml) — local dev infrastructure
- [`src/core/config/enviroment.validation.ts`](../../src/core/config/enviroment.validation.ts) — env var Joi schema
- [`src/main.ts`](../../src/main.ts) — app bootstrap
- [`.gitignore`](../../.gitignore) — verify `.env` is excluded

## Key Symbols for This Agent

- `validateEnvironmentVariables` @ `src/core/config/enviroment.validation.ts:6`
- `bootstrap` @ `src/main.ts:6`
- `AppModule` @ `src/app.module.ts:36`

## Documentation Touchpoints

- [Development Workflow](../docs/development-workflow.md)
- [Tooling](../docs/tooling.md)
- [Security](../docs/security.md)

## Collaboration Checklist

1. Verify `docker compose up -d` starts PostgreSQL and Redis cleanly
2. Confirm all required env vars are in the Joi validation schema
3. Validate `.env` is in `.gitignore` and no secrets are committed
4. Ensure CI pipeline runs lint → test → build in order
5. Test production build: `npm run build && npm run start:prod`
6. Update `docs/development-workflow.md` if setup steps change
