---
type: skill
name: Commit Message
description: Generate commit messages that follow conventional commits and repository scope conventions. Use when Creating git commits after code changes, Writing commit messages for staged changes, or Following conventional commit format for the project
skillSlug: commit-message
phases: [E, C]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

`base_api` uses Conventional Commits. Scopes map to NestJS modules: `auth`, `users`, `queue`, `pagination`, `core`. Use `docs` scope for `.context/` changes. Examples from git log: `feat: register queue module in app module`, `feat: create queue module`, `feat: add variables to redis`.

## Workflow

1. Run `git diff --staged` to review staged changes
2. Identify type: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`
3. Determine scope from the module affected: `auth`, `users`, `queue`, `core`, etc.
4. Write imperative subject line under 72 chars
5. Add body if explaining *why* adds value
6. Reference issue numbers if applicable

## Examples

**New use case:**
```
feat(users): add create user use case

Implements CreateUserUseCase returning Either<DomainError, CreateUserResponse>.
Wired in UsersModule with TypeORM repository injection.
```

**Bug fix:**
```
fix(auth): return 401 when JWT secret is missing

Previously threw unhandled ConfigService error on startup.
Now validateEnvironmentVariables catches missing JWT_SECRET early.
```

**Docs update:**
```
docs: fill architecture and data-flow context docs
```

**Refactor:**
```
refactor(core): extract AsyncResult type alias
```

## Quality Bar

- Imperative mood: "add" not "added"
- Subject under 72 characters
- Scope matches the affected module folder name
- Body explains *why*, not *what* (code shows what)
- One logical change per commit
- No period at end of subject line
