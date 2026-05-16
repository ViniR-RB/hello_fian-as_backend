---
slug: project-structure
category: architecture
generatedAt: 2026-05-15T14:27:53.502Z
relevantFiles:
  - src/app.controller.spec.ts
  - src/app.controller.ts
  - src/app.module.ts
  - src/app.service.ts
  - src/core
  - src/main.ts
  - src/modules
  - src/core/config
  - src/core/constants
  - src/core/core_module.ts
---

# How is the codebase organized?

## Project Structure

```
docs/
src/
test/
```

### NestJS Structure

- `src/` - Source code
  - `modules/` - Feature modules
  - `common/` - Shared code
  - `main.ts` - Application entry