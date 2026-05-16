import AuthTokenEntity from '@/modules/auth/domain/entities/auth_token.entity';
import UserEntity from '@/modules/users/domain/entities/user.entity';

export const USER_CONSTANTS = {
  id: 1,
  email: 'test@example.com',
  name: 'Test User',
  password: 'StrongPassword123',
  hashedPassword: '$2a$10$hashedPasswordExample',
  createdAt: new Date('2024-01-01T00:00:00.000Z'),
  updatedAt: new Date('2024-01-01T00:00:00.000Z'),
};

export const TOKEN_CONSTANTS = {
  accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.access.signature',
  refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refresh.signature',
};

export function makeUserEntity(): UserEntity {
  return UserEntity.fromData({
    id: USER_CONSTANTS.id,
    email: USER_CONSTANTS.email,
    name: USER_CONSTANTS.name,
    password: USER_CONSTANTS.hashedPassword,
    createdAt: USER_CONSTANTS.createdAt,
    updatedAt: USER_CONSTANTS.updatedAt,
  });
}

export function makeAuthTokenEntity(): AuthTokenEntity {
  return new AuthTokenEntity({
    accessToken: TOKEN_CONSTANTS.accessToken,
    refreshToken: TOKEN_CONSTANTS.refreshToken,
  });
}
