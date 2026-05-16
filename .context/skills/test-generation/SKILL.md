---
type: skill
name: Test Generation
description: Generate comprehensive test cases for code. Use when Writing tests for new functionality, Adding tests for bug fixes (regression tests), or Improving test coverage for existing code
skillSlug: test-generation
phases: [E, V]
generated: 2026-05-15
status: filled
scaffoldVersion: "2.0.0"
---

## Project Context

Tests are Jest `*.spec.ts` files colocated with source. Use `Test.createTestingModule` for NestJS unit tests. Always mock at the adapter boundary (`IUserRepository`, `IQueueService`) — never mock TypeORM internals. Assert both `Right` (success) and `Left` (failure) paths of `Either` results. Reference: `src/app.controller.spec.ts`, `src/modules/users/domain/entities/user.entity.spec.ts`.

## Workflow

1. Identify the unit under test: domain entity, use case, or controller
2. Set up `Test.createTestingModule` with mocked providers for all dependencies
3. Write the happy path test — assert `isRight()` and check `result.value`
4. Write one test per failure path — assert `isLeft()` and check the error type
5. Mock `IQueueService` with `jest.fn()` to avoid Redis dependency
6. Run `npm run test:cov` — verify coverage on the new file
7. Commit with `test: <description>`

## Examples

**Use case unit test:**
```typescript
describe('CreateUserService', () => {
  let service: CreateUserService;
  let repo: jest.Mocked<IUserRepository>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        CreateUserService,
        { provide: IUserRepository, useValue: { save: jest.fn() } },
        { provide: IQueueService, useValue: { add: jest.fn() } },
      ],
    }).compile();
    service = module.get(CreateUserService);
    repo = module.get(IUserRepository);
  });

  it('returns Right with user on success', async () => {
    repo.save.mockResolvedValue({ id: 'uuid', email: 'a@b.com' });
    const result = await service.execute({ email: 'a@b.com', password: 'secret' });
    expect(result.isRight()).toBe(true);
    expect(result.value.email).toBe('a@b.com');
  });

  it('returns Left when email already exists', async () => {
    repo.save.mockRejectedValue(new UserRepositoryException('duplicate'));
    const result = await service.execute({ email: 'a@b.com', password: 'secret' });
    expect(result.isLeft()).toBe(true);
  });
});
```

## Quality Bar

- Always test both `Right` (success) and `Left` (failure) paths
- Mock at adapter boundaries (`IUserRepository`, `IQueueService`) — not TypeORM directly
- Use `jest.fn()` for all mocked methods; verify calls with `toHaveBeenCalledWith`
- Never import infrastructure classes (`UserModel`, TypeORM) in domain unit tests
- Tests must be deterministic and isolated — no shared state between tests
- Run `npm run test:cov` after adding tests and check the coverage report
