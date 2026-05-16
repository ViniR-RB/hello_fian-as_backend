import ExtractUserService from '@/modules/auth/application/extract_user.service';
import {
  ExtractUserParam,
  ExtractUserResponse,
} from '@/modules/auth/domain/usecase/i_extract_user_use_case';
import {
  createUserRepositoryMock,
  mockFindOneSuccess,
  mockFindOneNotFound,
  mockFindOneError,
  resetUserRepositoryMock,
  MockUserRepository,
} from '@test/mocks/user-repository.mock';
import { makeUserEntity, USER_CONSTANTS } from '@test/constants/auth.constants';
import {
  UserRepositoryException,
  UserRepositoryNotFoundException,
} from '@/modules/users/exceptions/user_repository.exception';
import UserEntity from '@/modules/users/domain/entities/user.entity';

describe('ExtractUserService', () => {
  let service: ExtractUserService;
  let userRepository: MockUserRepository;

  const validParam = new ExtractUserParam(USER_CONSTANTS.id);

  beforeEach(() => {
    userRepository = createUserRepositoryMock();
    service = new ExtractUserService(userRepository as any);
  });

  afterEach(() => {
    resetUserRepositoryMock(userRepository);
  });

  describe('success path', () => {
    it('returns Right with ExtractUserResponse containing the found user entity', async () => {
      const userEntity = makeUserEntity();
      mockFindOneSuccess(userRepository, userEntity);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      expect(result.value).toBeInstanceOf(ExtractUserResponse);
      const response = result.value as ExtractUserResponse;
      expect(response.userEntity).toBeInstanceOf(UserEntity);
      expect(response.userEntity.id).toBe(USER_CONSTANTS.id);
      expect(response.userEntity.email).toBe(USER_CONSTANTS.email);
    });

    it('queries findOne with the userId from the param', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());

      await service.execute(validParam);

      expect(userRepository.findOne).toHaveBeenCalledWith({
        userId: USER_CONSTANTS.id,
      });
    });
  });

  describe('failure paths', () => {
    it('propagates Left when findOne returns Left with UserRepositoryNotFoundException', async () => {
      mockFindOneNotFound(userRepository);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as UserRepositoryNotFoundException;
      expect(error).toBeInstanceOf(UserRepositoryNotFoundException);
      expect(error.message).toBe('User not found');
      expect(error.statusCode).toBe(404);
    });

    it('propagates Left when findOne returns Left with a generic repository error', async () => {
      const repositoryError = new UserRepositoryException(
        'Database unavailable',
        503,
      );
      mockFindOneError(userRepository, repositoryError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(repositoryError);
    });
  });
});
