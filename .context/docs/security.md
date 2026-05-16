---
type: doc
name: security
description: Security policies, authentication, secrets management, and compliance requirements
category: security
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Security & Compliance Notes

`base_api` implements JWT-based stateless authentication with access and refresh tokens. Secrets are managed through environment variables validated at startup. Passwords are hashed before persistence. The architecture isolates auth logic in a dedicated module to centralize security decisions.

## Authentication & Authorization

- **Strategy**: Stateless JWT with two-token model — short-lived access tokens and longer-lived refresh tokens
- **Token issuance**: `AuthInfraJwtService` (`src/modules/auth/infra/services`) signs tokens with the `JWT_SECRET` environment variable
- **Use cases**:
  - `LoginUseCase` — verifies credentials, issues access + refresh tokens
  - `RefreshTokenUseCase` — validates refresh token, issues new access token
  - `ExtractUserUseCase` — decodes and validates access token, returns user identity
- **Authorization**: Route-level guards (NestJS `@UseGuards`) enforce authenticated access; RBAC is not yet implemented
- **Password handling**: Passwords are hashed with bcrypt before being stored; plaintext is never persisted
- **Token types**: `AuthTokenProps` (`src/modules/auth/domain/entities/auth_token.entity.ts`) captures the token pair shape

## Secrets & Sensitive Data

- **Environment variables**: All secrets (`JWT_SECRET`, `DATABASE_URL`, `REDIS_HOST`/`REDIS_PORT`, DB credentials) are injected at runtime via `.env` and validated by `validateEnvironmentVariables` (`src/core/config/enviroment.validation.ts`) using Joi schema — the app refuses to start with missing or malformed values
- **No secrets in code**: No hardcoded credentials anywhere in the codebase; `.env` is listed in `.gitignore`
- **Database credentials**: Passed via `DATABASE_URL`; never logged
- **Redis**: Connection credentials passed via env vars; no sensitive data stored in Redis beyond queue job payloads
- **Token rotation**: Refresh tokens enable short access token TTLs; invalidation strategy TBD (stateless by default)

## Compliance & Policies

- No formal compliance standards (GDPR, SOC2, HIPAA) are explicitly enforced yet, but the architecture supports adding data classification and audit logging
- Sensitive fields (passwords, tokens) are excluded from entity serialization via TypeORM column exclusion or response DTO mapping
- Input validation is enforced globally via NestJS `ValidationPipe` with `whitelist: true` to strip unknown properties

## Incident Response

- No formal on-call rotation defined at project level
- For security issues: review auth module (`src/modules/auth/`) and JWT secret rotation via environment variable update + redeploy
- Monitor for `UserRepositoryException` and auth-related errors in application logs for anomaly detection

## Related Resources

- [Architecture](architecture.md)
