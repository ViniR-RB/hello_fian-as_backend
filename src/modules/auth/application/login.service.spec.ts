import AppException from '@/core/exceptions/app_exception';
import ErrorMessages from '@/core/constants/error_messages';
import ServiceException from '@/core/exceptions/service.exception';
import LoginService from '@/modules/auth/application/login.service';
import AuthTokenEntity from '@/modules/auth/domain/entities/auth_token.entity';
import {
  LoginParam,
  LoginResponse,
} from '@/modules/auth/domain/usecase/i_login_use_case';
import {
  createEncryptionServiceMock,
  mockIsMatchSuccess,
  resetEncryptionServiceMock,
  MockEncryptionService,
} from '@test/mocks/encryption-service.mock';
import {
  createJwtTokenServiceMock,
  mockSignSuccess,
  MockJwtTokenService,
  resetJwtTokenServiceMock,
} from '@test/mocks/jwt-token-service.mock';
import {
  createUserRepositoryMock,
  mockFindOneSuccess,
  mockFindOneError,
  resetUserRepositoryMock,
  MockUserRepository,
} from '@test/mocks/user-repository.mock';
import {
  makeUserEntity,
  TOKEN_CONSTANTS,
  USER_CONSTANTS,
} from '@test/constants/auth.constants';
import { UserRepositoryNotFoundException } from '@/modules/users/exceptions/user_repository.exception';

describe('LoginService', () => {
  let service: LoginService;
  let userRepository: MockUserRepository;
  let encryptionService: MockEncryptionService;
  let jwtTokenService: MockJwtTokenService;

  const validParam = new LoginParam(
    USER_CONSTANTS.email,
    USER_CONSTANTS.password,
  );

  beforeEach(() => {
    userRepository = createUserRepositoryMock();
    encryptionService = createEncryptionServiceMock();
    jwtTokenService = createJwtTokenServiceMock();
    service = new LoginService(
      userRepository as any,
      encryptionService as any,
      jwtTokenService as any,
    );
  });

  afterEach(() => {
    resetUserRepositoryMock(userRepository);
    resetEncryptionServiceMock(encryptionService);
    resetJwtTokenServiceMock(jwtTokenService);
  });

  describe('success path', () => {
    it('returns Right with LoginResponse containing access and refresh tokens for valid credentials', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, true);
      mockSignSuccess(jwtTokenService);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      expect(result.value).toBeInstanceOf(LoginResponse);
      const response = result.value as LoginResponse;
      expect(response.authTokenEntity).toBeInstanceOf(AuthTokenEntity);
      expect(response.authTokenEntity.accessToken).toBe(
        TOKEN_CONSTANTS.accessToken,
      );
      expect(response.authTokenEntity.refreshToken).toBe(
        TOKEN_CONSTANTS.refreshToken,
      );
    });

    it('queries findOne with email and the required selectFields', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, true);
      mockSignSuccess(jwtTokenService);

      await service.execute(validParam);

      expect(userRepository.findOne).toHaveBeenCalledWith({
        userEmail: USER_CONSTANTS.email,
        selectFields: ['id', 'password', 'name', 'email'],
      });
    });

    it('calls sign twice — once for access token and once for refresh token', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, true);
      mockSignSuccess(jwtTokenService);

      await service.execute(validParam);

      expect(jwtTokenService.sign).toHaveBeenCalledTimes(2);
      const [firstCall, secondCall] = jwtTokenService.sign.mock.calls;
      expect(firstCall[0].type).toBe('access');
      expect(secondCall[0].type).toBe('refresh');
    });
  });

  describe('failure paths', () => {
    it('propagates Left when findOne returns Left (user not found)', async () => {
      const notFoundError = new UserRepositoryNotFoundException();
      mockFindOneError(userRepository, notFoundError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(notFoundError);
      expect(encryptionService.isMatch).not.toHaveBeenCalled();
      expect(jwtTokenService.sign).not.toHaveBeenCalled();
    });

    it('returns Left with 400 ServiceException when password does not match', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, false);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as ServiceException;
      expect(error).toBeInstanceOf(ServiceException);
      expect(error.message).toBe(ErrorMessages.INVALID_CREDENTIALS);
      expect(error.statusCode).toBe(400);
      expect(jwtTokenService.sign).not.toHaveBeenCalled();
    });

    it('returns Left with 500 AppException when sign throws an unexpected error', async () => {
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, true);
      jwtTokenService.sign.mockRejectedValue(new Error('JWT library crash'));

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as AppException;
      expect(error).toBeInstanceOf(AppException);
      expect(error.statusCode).toBe(500);
      expect(error.message).toBe(ErrorMessages.UNEXPECTED_ERROR);
    });

    it('returns Left with original AppException when sign throws an AppException', async () => {
      const jwtAppError = new AppException(
        'JWT signing configuration error',
        503,
      );
      mockFindOneSuccess(userRepository, makeUserEntity());
      mockIsMatchSuccess(encryptionService, true);
      jwtTokenService.sign.mockRejectedValue(jwtAppError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(jwtAppError);
    });
  });
});
