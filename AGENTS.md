# AGENTS.md

## Dev environment tips
- Start the full environment with `docker compose up -d` — this starts the app (`nest-dev`), PostgreSQL (`base-postgres`), and Redis (`base-redis`) as containers.
- The application runs inside the `nest-dev` container with hot reload; source code is mounted via volume so edits reflect immediately.
- Run commands inside the app container: `docker compose exec nest-dev pnpm run lint`, `docker compose exec nest-dev pnpm test`, etc.
- Check container status with `docker compose ps` and tail logs with `docker compose logs -f nest-dev`.
- Access PostgreSQL directly: `docker compose exec base-postgres psql -U $DATABASE_USERNAME -d $DATABASE_NAME`.
- Stop all services with `docker compose down`; use `docker compose down -v` to also wipe the `pgdata` volume.
- Debug port `9229` is exposed — attach a Node.js debugger to `localhost:9229` from the host.

## Testing instructions
- Run the full Jest suite inside the container: `docker compose exec nest-dev pnpm test`.
- Watch mode while iterating on a failing spec: `docker compose exec nest-dev pnpm test -- --watch`.
- Run a single file: `docker compose exec nest-dev pnpm test -- src/modules/users/domain/entities/user.entity.spec.ts`.
- Check coverage: `docker compose exec nest-dev pnpm run test:cov`.
- Type-check without emitting: `docker compose exec nest-dev pnpm exec tsc --noEmit`.
- Lint: `docker compose exec nest-dev pnpm run lint`.
- Run lint + test + typecheck before opening a PR to mimic CI.
- Add or update a `*.spec.ts` alongside any use case, entity, or controller change.

## PR instructions
- Follow Conventional Commits (for example, `feat(scaffolding): add doc links`).
- Cross-link new scaffolds in `docs/README.md` and `agents/README.md` so future agents can find them.
- Attach sample CLI output or generated markdown when behaviour shifts.
- Confirm the built artefacts in `dist/` match the new source changes.

## Repository map
- `docker-compose.yml/` — explain what lives here and when agents should edit it.
- `Dockerfile.dev/` — explain what lives here and when agents should edit it.
- `docs/` — explain what lives here and when agents should edit it.
- `eslint.config.mjs/` — explain what lives here and when agents should edit it.
- `nest-cli.json/` — explain what lives here and when agents should edit it.
- `package.json/` — explain what lives here and when agents should edit it.
- `pnpm-lock.yaml/` — explain what lives here and when agents should edit it.
- `README.md/` — explain what lives here and when agents should edit it.

## AI Context References
- Documentation index: `.context/docs/README.md`
- Agent playbooks: `.context/agents/README.md`
- Contributor guide: `CONTRIBUTING.md`
