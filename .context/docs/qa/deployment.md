---
slug: deployment
category: operations
generatedAt: 2026-05-15T14:27:53.548Z
relevantFiles:
  - Dockerfile.dev
  - docker-compose.yml
---

# How do I deploy this project?

## Deployment

### Docker

This project includes Docker configuration.

```bash
docker build -t app .
docker run -p 3000:3000 app
```
