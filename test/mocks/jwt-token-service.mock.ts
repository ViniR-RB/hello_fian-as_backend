import IJwtTokenService from '@/modules/auth/adapters/jwt_token_service.interface';
import { TOKEN_CONSTANTS } from '@test/constants/auth.constants';

export type MockJwtTokenService = {
  [K in keyof IJwtTokenService]: jest.Mock;
};

export function createJwtTokenServiceMock(): MockJwtTokenService {
  return {
    sign: jest.fn(),
    verify: jest.fn(),
  };
}

export function mockSignSuccess(mock: MockJwtTokenService): void {
  mock.sign
    .mockResolvedValueOnce(TOKEN_CONSTANTS.accessToken)
    .mockResolvedValueOnce(TOKEN_CONSTANTS.refreshToken);
}

export function mockSignError(mock: MockJwtTokenService, error: Error): void {
  mock.sign.mockRejectedValue(error);
}

export function resetJwtTokenServiceMock(mock: MockJwtTokenService): void {
  mock.sign.mockReset();
  mock.verify.mockReset();
}
