import IEncryptionService from '@/modules/auth/adapters/encryption_service.interface';
import { USER_CONSTANTS } from '@test/constants/auth.constants';

export type MockEncryptionService = {
  [K in keyof IEncryptionService]: jest.Mock;
};

export function createEncryptionServiceMock(): MockEncryptionService {
  return {
    hashString: jest.fn(),
    isMatch: jest.fn(),
  };
}

export function mockHashStringSuccess(
  mock: MockEncryptionService,
  hash?: string,
): void {
  mock.hashString.mockResolvedValue(hash ?? USER_CONSTANTS.hashedPassword);
}

export function mockIsMatchSuccess(
  mock: MockEncryptionService,
  match = true,
): void {
  mock.isMatch.mockResolvedValue(match);
}

export function resetEncryptionServiceMock(mock: MockEncryptionService): void {
  mock.hashString.mockReset();
  mock.isMatch.mockReset();
}
