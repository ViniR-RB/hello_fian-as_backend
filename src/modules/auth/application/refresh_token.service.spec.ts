import AppException from '@/core/exceptions/app_exception';
import ErrorMessages from '@/core/constants/error_messages';
import RefreshTokenService from '@/modules/auth/application/refresh_token.service';
import AuthTokenEntity from '@/modules/auth/domain/entities/auth_token.entity';
import {
  RefreshTokenParam,
  RefreshTokenResponse,
} from '@/modules/auth/domain/usecase/i_refresh_token_use_case';
import {
  createJwtTokenServiceMock,
  mockSignSuccess,
  mockSignError,
  MockJwtTokenService,
  resetJwtTokenServiceMock,
} from '@test/mocks/jwt-token-service.mock';
import {
  TOKEN_CONSTANTS,
  USER_CONSTANTS,
} from '@test/constants/auth.constants';

describe('RefreshTokenService', () => {
  let service: RefreshTokenService;
  let jwtTokenService: MockJwtTokenService;

  const validParam = new RefreshTokenParam(USER_CONSTANTS.id);

  beforeEach(() => {
    jwtTokenService = createJwtTokenServiceMock();
    service = new RefreshTokenService(jwtTokenService as any);
  });

  afterEach(() => {
    resetJwtTokenServiceMock(jwtTokenService);
  });

  describe('success path', () => {
    it('returns Right with RefreshTokenResponse containing new access and refresh tokens', async () => {
      mockSignSuccess(jwtTokenService);

      const result = await service.execute(validParam);

      expect(result.isRight()).toBe(true);
      expect(result.value).toBeInstanceOf(RefreshTokenResponse);
      const response = result.value as RefreshTokenResponse;
      expect(response.authTokens).toBeInstanceOf(AuthTokenEntity);
      expect(response.authTokens.accessToken).toBe(TOKEN_CONSTANTS.accessToken);
      expect(response.authTokens.refreshToken).toBe(
        TOKEN_CONSTANTS.refreshToken,
      );
    });

    it('signs access token first, then refresh token, both with the correct sub', async () => {
      mockSignSuccess(jwtTokenService);

      await service.execute(validParam);

      expect(jwtTokenService.sign).toHaveBeenCalledTimes(2);
      const [firstCall, secondCall] = jwtTokenService.sign.mock.calls;
      expect(firstCall[0].sub).toBe(USER_CONSTANTS.id);
      expect(firstCall[0].type).toBe('access');
      expect(secondCall[0].sub).toBe(USER_CONSTANTS.id);
      expect(secondCall[0].type).toBe('refresh');
    });
  });

  describe('failure paths', () => {
    it('returns Left with 500 AppException when sign throws an unexpected non-AppException error', async () => {
      mockSignError(jwtTokenService, new Error('Token library unavailable'));

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      const error = result.value as AppException;
      expect(error).toBeInstanceOf(AppException);
      expect(error.statusCode).toBe(500);
      expect(error.message).toBe(ErrorMessages.UNEXPECTED_ERROR);
    });

    it('returns Left with the original AppException when sign throws an AppException', async () => {
      const signingError = new AppException('Signing key not configured', 503);
      mockSignError(jwtTokenService, signingError);

      const result = await service.execute(validParam);

      expect(result.isLeft()).toBe(true);
      expect(result.value).toBe(signingError);
    });
  });
});
