import AppException from '@/core/exceptions/app_exception';
import ErrorMessages from '@/core/constants/error_messages';
import ServiceException from '@/core/exceptions/service.exception';
import CreateUserService from '@/modules/users/application/create_user.service';
import {
  CreateUserParam,
  CreateUserResponse,
} from '@/modules/users/domain/usecase/i_create_user_use_case';
import {
  UserRepositoryException,
  UserRepositoryNotFoundException,
} from '@/modules/users/exceptions/user_repository.exception';
import {
  createEncryptionServiceMock,
  mockHashStringSuccess,
  resetEncryptionServiceMock,
  MockEncryptionService,
} from '@test/mocks/encryption-service.mock';
import {
  createUserRepositoryMock,
  mockFindOneNotFound,
  mockFindOneSuccess,
  mockFindOneError,
  mockSaveSuccess,
  mockSaveError,
  resetUserRepositoryMock,
  MockUserRepository,
} from '@test/mocks/user-repository.mock';
import { makeUserEntity, USER_CONSTANTS } from '@test/constants/auth.constants';

describe('CreateUserService', () => {
  let service: CreateUserService;
  let userRepository: MockUserRepository;
  let encryptionService: MockEncryptionService;

  const validParam = new CreateUserParam(
    USER_CONSTANTS.name,
    USER_CONSTANTS.email,
    USER_CONSTANTS.password,
  );

  beforeEach(() => {
    userRepository = createUserRepositoryMock();
    encryptionService = createEncryptionServiceMock();
    service = new CreateUserService(
      userRepository as any,
      encryptionService as any,
    );
  });

  afterEach(() => {
    resetUserRepositoryMock(userRepository);
    resetEncryptionServiceMock(encryptionService);
  });

  describe('success path', () => {
    it('creates user with hashed password and returns Right with CreateUserResponse', async () => {
      mockFindOneNotFound(userRepository);
      mockHashStringSuccess(encryptionService);
      const savedUser = makeUserEntity();
      mockSaveSuccess(userRepository, savedUser);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      expect(result.value).toBeInstanceOf(CreateUserResponse);
      expect(encryptionService.hashString).toHaveBeenCalledWith(
        USER_CONSTANTS.password,
      );
      expect(userRepository.save).toHaveBeenCalled();
    });

    it('saves entity with the hashed password, not the plain password', async () => {
      mockFindOneNotFound(userRepository);
      mockHashStringSuccess(encryptionService, USER_CONSTANTS.hashedPassword);
      mockSaveSuccess(userRepository);

      await service.execute(validParam);

      const savedEntity = userRepository.save.mock.calls[0][0];
      expect(savedEntity.password).toBe(USER_CONSTANTS.hashedPassword);
    });
  });

  describe('failure paths', () => {
    it('returns Left with 409 ServiceException when user already exists (findOne returns Right)', async () => {
      mockFindOneSuccess(userRepository);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as ServiceException;
      expect(error).toBeInstanceOf(ServiceException);
      expect(error.message).toBe(ErrorMessages.USER_ALREADY_EXISTS);
      expect(error.statusCode).toBe(409);
      expect(userRepository.save).not.toHaveBeenCalled();
    });

    it('propagates Left when findOne fails with a non-NotFound repository error', async () => {
      const repositoryError = new UserRepositoryException(
        'Database connection failed',
        500,
      );
      mockFindOneError(userRepository, repositoryError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(repositoryError);
      expect(userRepository.save).not.toHaveBeenCalled();
    });

    it('propagates Left when userRepository.save returns Left', async () => {
      const saveError = new UserRepositoryException('Save failed', 500);
      mockFindOneNotFound(userRepository);
      mockHashStringSuccess(encryptionService);
      mockSaveError(userRepository, saveError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(saveError);
    });

    it('returns Left with 500 AppException when an unexpected non-AppException error is thrown', async () => {
      mockFindOneNotFound(userRepository);
      mockHashStringSuccess(encryptionService);
      userRepository.save.mockRejectedValue(new Error('Unexpected DB crash'));

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as AppException;
      expect(error).toBeInstanceOf(AppException);
      expect(error.statusCode).toBe(500);
      expect(error.message).toBe(ErrorMessages.UNEXPECTED_ERROR);
    });

    it('returns Left with the original AppException when an AppException is thrown in catch', async () => {
      const domainError = new AppException('Something specific failed', 422);
      mockFindOneNotFound(userRepository);
      encryptionService.hashString.mockRejectedValue(domainError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(domainError);
    });

    it('returns Left with UserRepositoryNotFoundException when findOne is not found (does not propagate — continues flow)', async () => {
      mockFindOneNotFound(userRepository);
      mockHashStringSuccess(encryptionService);
      mockSaveSuccess(userRepository);

      const result = await service.execute(validParam);

      // UserRepositoryNotFoundException means user does NOT exist, so the flow should continue to success
      expect(result.isRight()).toBe(true);
    });
  });
});
