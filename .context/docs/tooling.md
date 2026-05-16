---
type: doc
name: tooling
description: Scripts, IDE settings, automation, and developer productivity tips
category: tooling
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Tooling & Productivity Guide

This guide covers the scripts, automation, and editor setup that keep development fast and consistent in `base_api`.

## Required Tooling

- **Node.js** (v18+) — runtime; install via `nvm` or system package manager
- **npm** — package manager; comes with Node.js
- **Docker & Docker Compose** — required for local PostgreSQL and Redis instances; install Docker Desktop or `docker` + `docker-compose-plugin`
- **NestJS CLI** (`@nestjs/cli`) — optional but useful for generating modules/controllers/services: `npm install -g @nestjs/cli`
- **TypeScript** — included as a dev dependency; run via `npx tsc`

## Recommended Automation

- **Dev server with hot reload**: `npm run start:dev` — uses `@nestjs/cli` watch mode, rebuilds on file changes
- **Linting**: `npm run lint` — ESLint with TypeScript rules; run before committing
- **Formatting**: `npm run format` — Prettier; auto-fixes formatting issues
- **Type checking**: `npx tsc --noEmit` — validates types without emitting files
- **Test watch**: `npm run test:watch` — Jest in watch mode during active development
- **Build**: `npm run build` — compiles TypeScript to `dist/`
- **Docker infrastructure**: `docker compose up -d` — starts PostgreSQL on port 5432 and Redis on port 6379

Recommended pre-commit habit: run `npm run lint && npm run test` before pushing.

## IDE / Editor Setup

**VS Code** (recommended):
- Extension: **ESLint** (`dbaeumer.vscode-eslint`) — inline lint errors
- Extension: **Prettier** (`esbenp.prettier-vscode`) — format on save
- Extension: **NestJS Snippets** — boilerplate for modules, controllers, services
- Extension: **REST Client** or **Thunder Client** — test API endpoints without leaving the editor
- Set `"editor.formatOnSave": true` and `"editor.defaultFormatter": "esbenp.prettier-vscode"` in workspace settings

**JetBrains (WebStorm/IDEA)**:
- Enable built-in ESLint and Prettier support under Settings → Languages & Frameworks → JavaScript
- Mark `src/` as Sources Root for path resolution

## Productivity Tips

- Use `nest g module <name>` / `nest g service <name>` / `nest g controller <name>` to scaffold new feature modules following the existing structure
- Keep Docker Compose running in the background during development; restart with `docker compose restart` if connections drop
- Use `npm run start:debug` to attach a Node.js debugger (VS Code launch config: `"request": "attach", "port": 9229`)
- Swagger UI is available at `http://localhost:3000/api` in dev mode — useful for manual endpoint testing

## Related Resources

- [Development Workflow](development-workflow.md)
