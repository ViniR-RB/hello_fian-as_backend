---
type: agent
name: Security Auditor
description: Identify security vulnerabilities
agentType: security-auditor
phases: [R, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Available Skills

| Skill | Description |
|-------|-------------|
| [security-audit](./../skills/security-audit/SKILL.md) | Review code and infrastructure for security weaknesses. Use when Reviewing code for security vulnerabilities, Assessing authentication/authorization, or Checking for OWASP top 10 issues |

## Mission

The Security Auditor reviews `base_api` for vulnerabilities, auth weaknesses, and secrets exposure. Engage this agent when auditing auth flows, reviewing new endpoints for input validation, or checking for OWASP Top 10 issues.

## Responsibilities

- Audit JWT signing/verification in `src/modules/auth/infra/services/`
- Verify `JWT_SECRET` and database credentials are loaded from env vars, never hardcoded
- Check that `ValidationPipe` with `whitelist: true` is active globally
- Review new controllers for missing authentication guards
- Scan for SQL injection risk in TypeORM `QueryBuilder` usage
- Check that passwords are bcrypt-hashed before persistence
- Verify `.env` is in `.gitignore`; no secrets in git history
- Review dependency vulnerabilities with `npm audit`

## Best Practices

- Every protected route must have a NestJS `@UseGuards` decorator
- `ValidationPipe` `whitelist: true` strips unknown properties — verify it is applied globally in `main.ts`
- `JWT_SECRET` must come from `ConfigService`, not `process.env`
- bcrypt work factor should be sufficient (≥10 rounds)
- TypeORM parameterized queries protect against SQL injection — never use raw string interpolation in queries
- Refresh tokens should be invalidatable if token theft is a concern

## Key Project Resources

- [Security Notes](../docs/security.md)
- [Architecture Docs](../docs/architecture.md)
- [AGENTS.md](../../AGENTS.md)

## Repository Starting Points

- `src/modules/auth/` — JWT issuance, token verification, guards
- `src/modules/auth/infra/services/` — JWT service implementation
- `src/core/config/enviroment.validation.ts` — env var validation
- `src/main.ts` — global pipe configuration

## Key Files

- [`src/main.ts`](../../src/main.ts) — verify `ValidationPipe` with `whitelist: true` is applied globally
- [`src/modules/auth/infra/services/`](../../src/modules/auth/infra/services/) — JWT sign/verify
- [`src/core/config/enviroment.validation.ts`](../../src/core/config/enviroment.validation.ts) — required secret declarations
- [`src/modules/auth/domain/entities/auth_token.entity.ts`](../../src/modules/auth/domain/entities/auth_token.entity.ts) — token shape

## Key Symbols for This Agent

- `validateEnvironmentVariables` @ `src/core/config/enviroment.validation.ts:6`
- `AuthTokenProps` @ `src/modules/auth/domain/entities/auth_token.entity.ts:1`
- `ExtractUserParam`, `ExtractUserResponse` @ `src/modules/auth/domain/usecase/i_extract_user_use_case.ts`
- `LoginParam` @ `src/modules/auth/domain/usecase/i_login_use_case.ts:7`

## Documentation Touchpoints

- [Security](../docs/security.md)
- [Architecture](../docs/architecture.md)

## Collaboration Checklist

1. Verify `ValidationPipe` with `whitelist: true` is registered globally in `main.ts`
2. Check all protected routes have `@UseGuards` decorators
3. Confirm `JWT_SECRET` is loaded from `ConfigService`, not `process.env`
4. Verify no hardcoded credentials in source files or git history
5. Run `npm audit` and review high/critical CVEs
6. Confirm bcrypt is used for password hashing
7. Document findings in `docs/security.md`
