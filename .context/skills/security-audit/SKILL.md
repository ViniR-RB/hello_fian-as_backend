---
type: skill
name: Security Audit
description: Review code and infrastructure for security weaknesses. Use when Reviewing code for security vulnerabilities, Assessing authentication/authorization, or Checking for OWASP top 10 issues
skillSlug: security-audit
phases: [R, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

`base_api` security surface: JWT auth (`src/modules/auth/infra/services/`), bcrypt password hashing, `ValidationPipe` with `whitelist: true` (global in `src/main.ts`), and Joi env var validation at startup. Key risks: missing `@UseGuards` on protected routes, `JWT_SECRET` not loaded from `ConfigService`, hardcoded credentials, and TypeORM QueryBuilder with string interpolation.

## Workflow

1. Verify `ValidationPipe` with `whitelist: true` is applied globally in `src/main.ts`
2. Check every controller endpoint for `@UseGuards` on protected routes
3. Confirm `JWT_SECRET` and all secrets come from `ConfigService`, not `process.env`
4. Review TypeORM queries — no raw string interpolation (SQL injection risk)
5. Verify passwords are bcrypt-hashed before persistence
6. Run `npm audit` — review high/critical CVEs
7. Check `.gitignore` covers `.env`; scan git history for committed secrets
8. Document findings with severity

## Examples

**Finding: unguarded endpoint:**
```typescript
// CRITICAL — admin endpoint missing guard
@Get('admin/users')
// Missing: @UseGuards(JwtAuthGuard)
async listAllUsers() { ... }
```

**Finding: secret from process.env:**
```typescript
// HIGH — should use ConfigService
const secret = process.env.JWT_SECRET; // bypass validation
// Fix:
const secret = this.configService.get<string>('JWT_SECRET');
```

**Finding: SQL injection risk:**
```typescript
// HIGH — raw interpolation in QueryBuilder
.where(`user.email = '${email}'`) // injectable!
// Fix:
.where('user.email = :email', { email })
```

## Quality Bar

- Every protected route must have `@UseGuards`
- All secrets via `ConfigService` only — no `process.env`
- TypeORM queries must use parameterized values, never string interpolation
- bcrypt rounds ≥ 10
- `npm audit` must have no unaddressed high/critical CVEs
- No secrets in git history (`git log -S <secret>` scan)
