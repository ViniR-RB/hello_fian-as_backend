---
slug: authentication
category: features
generatedAt: 2026-05-15T14:27:53.526Z
relevantFiles:
  - src/modules/auth/domain/usecase/i_login_use_case.ts
  - src/modules/auth/domain/entities/auth_token.entity.ts
  - src/modules/auth/infra/services/encryption.service.ts
  - src/modules/auth/symbols.ts
---

# How does authentication work?

## Authentication

### Implementation Details

- Auth-related symbol: LoginParam
- Auth-related symbol: LoginResponse
- Auth-related symbol: AuthTokenProps
- Auth library import: bcryptjs
- Auth-related file path